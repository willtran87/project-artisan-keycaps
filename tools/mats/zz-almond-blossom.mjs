// After Vincent van Gogh's Almond Blossom.
import { Pic, bands, hash, shades, smooth } from './kit.mjs';

const { cos, hypot, max, PI, round, sin } = Math;
const line = '#14303a', soft = '#24585c', sky = ['#4fb3b8', '#3aa5ae', '#2f97a8'], sage = shades('#9aad7e'), dark = shades('#64805c'), olive = shades('#b9a044'), bark = shades('#a48e74'), rusty = shades('#c07a34');
const white = '#fbf8ea', milk = '#e6ebcb', leaf = '#b4c98c', pink = '#f3cfc6', rose = '#dd9a90', yellow = '#e9c63a', red = '#cf4630', stem = '#5f8f4c';
// Shades that are nearly the same are made one, to keep the list of colours short.
Object.assign(sage, { 0: line }); Object.assign(olive, { 1: bark[2], 5: olive[4] }); Object.assign(bark, { 1: bark[2], 4: bark[5], 6: olive[6] }); Object.assign(rusty, { 1: rusty[2], 4: rusty[5], 6: olive[6] }); Object.assign(dark, { 1: sage[1], 5: dark[4], 6: sage[5] });

export default (w, h) => {
  // The sky: flat turquoise, a little deeper towards the bottom, with a few short strokes of the brush.
  const p = new Pic(w, h, bands(sky, (x, y) => (y + 9 * sin(x / 27) - 6) / 112, { soft: 0.35 }));

  // Short strokes of the brush in the open sky, each a tone darker or lighter than what is under it.
  for (let j = 0; j < 12; j++) for (let i = 0; i < 12; i++) { const x = i * 21 + (j % 3) * 7 - 4 + hash(i, j, 0, 3) * 3, y = 5 + j * 9.6 + hash(i, j, 1, 3) * 3, k = sky.indexOf(p.get(max(0, round(x)), round(y))); p.curve([[x, y], [x + 3, y - 1], [x + 7, y - 1], [x + 10, y + 0.6]], sky[k === 2 ? 1 : k + 1]); }

  /** Branches grown together: each is [points, widths, colour, rings], and one dark line goes round them all. */
  const grow = (list, heavy = true) => {
    const all = p.layer();
    for (const [points, wide, c, rings = 0] of list) {
      const l = p.layer(), path = smooth(points), m = p.layer(), ws = [].concat(wide), at = (i) => { const t = (i / path.length) * (ws.length - 1), k = Math.floor(t); return ws[k] + ((ws[k + 1] ?? ws[k]) - ws[k]) * (t - k); };
      l.line(path, c[4], wide);
      // Knuckles, where old twigs broke off.
      if (rings) path.forEach(([x, y], i) => { if (i % 13 === 6) l.oval(x, y, at(i) / 2 + 0.7, at(i) / 2 + 0.7, c[4]); });
      const was = p.layer().put(l);
      // Where a branch is thin there is no room for light and dark side by side: it gets one tone and a light top.
      const run = (x, y, u, v) => { let n = 1; while (n < 9 && was.has(x + u * n, y + v * n)) n++; let k = 1; while (k < 9 && was.has(x - u * k, y - v * k)) k++; return n + k - 1; };
      const thin = (x, y) => { const a = run(x, y, 1, 0), b = run(x, y, 0, 1); return Math.min(a, b) < 4 || Math.max(a, b) < 8; };
      l.each((v, x, y) => (thin(x, y) ? (!was.has(x, y - 1) ? c[5] : c[4]) : !was.has(x, y - 1) || !was.has(x - 1, y) ? c[6] : !was.has(x, y + 1) || !was.has(x + 1, y) ? c[1] : !was.has(x, y + 2) || !was.has(x + 2, y) ? c[2] : v));
      let gone = 0, next = rings, n = 0;
      if (rings) path.slice(1).forEach(([x, y], i) => {
        const [u, v] = path[i], d = hypot(x - u, y - v) || 1, tx = (x - u) / d, ty = (y - v) / d, side = tx - ty > 0 ? 1 : -1, r = at(i) / 2, to = (a, b) => [x - ty * a * side - tx * b, y + tx * a * side - ty * b];
        gone += d; if (gone < next) return; next += rings * (0.7 + 0.7 * hash(n++, 1, 0, 7));
        // The bark goes round in curved strokes: dark from the shaded side, light behind them.
        const arc = (from, till, back) => m.line(Array.from({ length: 7 }, (_, q) => { const a = from + ((till - from) * q) / 6; return to(a, -0.9 * r * (a / r) ** 2 - back); }), back ? c[6] : c[2]);
        if (r > 2.1) arc(r * 0.5, -r, 1.4);
        arc(r, r > 2.1 ? -r * 0.75 : -r * 0.2, 0);
      });
      l.put(m, 0, 0, { only: (x, y) => was.has(x, y) });
      all.put(l);
    }
    if (heavy) p.put(p.layer().put(all).each(() => line), 1, 1);
    p.put(all.outline(line));
  };
  const branch = (points, wide, c, rings) => grow([[points, wide, c, rings]]), twig = (points, c, wide = 1.6) => { const l = p.layer().curve(points, c[4], wide); l.each((v, x, y) => (wide > 1.7 && !l.has(x, y + 1) ? c[2] : c[5])); p.put(l.outline(line)); };

  // Thin twigs first, the far ones.
  for (const [pts, c, wide] of [
    [[[36, 3], [30, 4], [24, 6], [18, 4], [10, 5]], sage], [[[47, 12], [48, 9]], sage], [[[38, 2], [38, 9], [39, 15], [42, 21]], sage, 2.4], [[[42, 22], [41, 28], [44, 33], [52, 39], [62, 44], [74, 47], [86, 48]], sage, 2], [[[41, 31], [34, 35], [29, 35]], sage], [[[44, 26], [47, 32], [54, 32], [60, 31]], sage],
    [[[6, 21], [8, 26], [10, 31], [13, 36], [19, 43], [24, 51], [31, 57], [40, 62], [47, 65]], bark, 2], [[[4, 28], [9, 27]], bark], [[[19, 43], [19, 40]], bark], [[[28, 58], [31, 57]], bark],
    [[[38, 45], [45, 46], [50, 49], [55, 46], [58, 48]], rusty, 2], [[[58, 49], [66, 47], [76, 50], [87, 47]], sage, 2], [[[50, 53], [55, 55], [60, 55]], rusty, 2],
    [[[96, 27], [104, 29], [112, 33], [118, 38]], bark, 2], [[[82, 27], [90, 26], [97, 27]], bark, 2], [[[92, 3], [100, 5], [108, 9], [118, 11], [125, 17]], bark, 2], [[[130, 4], [129, 12], [124, 19]], bark, 2], [[[128, 12], [126, 9]], bark],
    [[[123, 20], [132, 19], [142, 17]], sage, 2], [[[119, 36], [124, 34], [133, 35], [141, 32], [147, 27], [155, 26], [162, 24]], sage, 2], [[[155, 26], [160, 20]], sage], [[[108, 39], [117, 39]], dark], [[[106, 51], [111, 54], [117, 56], [122, 57]], sage, 2.4],
    [[[128, 64], [134, 61], [140, 53], [146, 50]], bark, 2], [[[129, 79], [134, 75], [138, 72]], bark, 2], [[[144, 74], [149, 63], [154, 51], [157, 44], [161, 37], [171, 36], [177, 33]], bark, 2],
    [[[157, 57], [168, 58], [176, 58], [181, 56]], sage], [[[176, 59], [166, 65], [159, 70], [151, 70]], sage, 2], [[[176, 58], [186, 63], [191, 67]], sage], [[[151, 77], [156, 74], [153, 70]], bark],
    [[[184, 9], [191, 9], [199, 10], [204, 5], [206, -2]], dark], [[[184, 11], [189, 15], [194, 15]], dark],
    [[[74, 86], [88, 89], [104, 89], [124, 90]], sage, 3], [[[76, 86], [66, 83], [57, 81], [50, 79], [45, 74]], bark, 2.4],
    [[[142, 90], [150, 89], [158, 88]], dark, 2], [[[142, 91], [147, 93], [148, 95]], dark], [[[150, 97], [155, 97], [160, 95]], olive],
    [[[160, 90], [160, 100], [157, 108], [157, 116]], bark, 2], [[[164, 94], [172, 101], [184, 103], [198, 103], [204, 105]], olive, 2], [[[178, 102], [184, 105], [190, 109]], olive], [[[198, 103], [203, 100]], olive],
    [[[88, 64], [84, 68], [82, 73], [82, 76]], dark],
  ]) twig(pts, c, wide);

  // The olive wood in the lower left corner.
  branch([[-3, 77], [6, 76], [11, 79], [14, 84], [19, 86], [22, 91], [29, 98], [34, 103], [37, 109]], [2, 2, 3, 3, 4, 5], olive);
  twig([[6, 76], [6, 72]], olive, 2); twig([[12, 82], [14, 80]], olive, 2); twig([[18, 86], [20, 83]], olive, 2);
  twig([[34, 102], [37, 98], [36, 92]], olive, 2.6);
  branch([[38, 110], [41, 104], [46, 99]], [3, 5, 5], olive, 4);
  branch([[20, 106], [30, 107], [38, 110], [48, 118]], [4, 4, 5, 6], olive, 6);
  // The old stump on the left, with a stub of orange wood.
  grow([[[[59, 65], [60, 70], [56, 76]], [3, 4, 2.6], rusty], [[[42, 77], [46, 72], [48, 67]], [3, 3.4, 4], sage, 5], [[[48, 66], [54, 68], [59, 70]], [6, 4, 3], sage, 4],
    [[[14, 81], [21, 79], [31, 76], [40, 72], [45, 67], [48, 62], [47, 55]], [1.6, 2, 3, 4, 4, 3.4, 3], olive, 6], [[[41, 65], [43, 69]], [3, 3], olive]]);

  // Stubs of old wood behind the gnarled middle.
  twig([[80, 58], [76, 56]], olive, 2);
  grow([[[[70, 59], [73, 63], [72, 68]], [3, 3.4, 3], sage, 4], [[[92, 53], [92, 57], [97, 56]], [3, 3, 3], sage], [[[80, 37], [85, 37], [86, 43]], [2.6, 3, 3], bark], [[[62, 60], [67, 58], [68, 53], [64, 52]], [4, 4, 4, 3], sage, 4]]);
  // Everything that grows out of the great bough along the bottom, and the bough itself.
  grow([
    [[[104, 61], [100, 62], [95, 65], [90, 66], [86, 63], [81, 61], [80, 57], [82, 53]], [5, 4, 5, 4, 4, 4, 3, 2], olive, 5], [[[94, 65], [93, 71]], [4, 3.4], sage],
    [[[82, 101], [79, 93], [75, 85], [74, 74], [70, 67], [64, 62], [61, 56], [58, 49], [54, 46]], [6, 5, 5, 5, 6, 6, 5, 4, 2.4], sage, 4],
    [[[112, 112], [112, 100], [111, 90], [109, 78], [108, 68], [105, 60], [97, 55], [92, 50], [86, 46], [79, 43], [71, 41], [67, 35], [60, 30], [52, 26], [49, 23], [49, 18], [45, 13], [41, 8], [37, 0], [36, -4]], [8, 7, 6, 6, 6, 6, 6, 5, 5, 4, 3, 3.4, 3, 3, 3, 3, 3, 3, 3.4], sage, 5],
    [[[95, 104], [94, 95], [91, 86], [93, 80], [93, 77]], [7, 5, 4, 4, 3], sage, 5], [[[64, 118], [66, 108], [72, 103]], [6, 8, 8], sage, 4],
    [[[41, 88], [47, 90], [50, 95], [55, 101], [64, 104], [75, 103], [84, 102], [95, 104], [107, 107], [118, 111], [130, 118]], [4, 6, 7, 8, 8, 8, 9, 10, 10, 11, 12], sage, 4],
  ]);
  p.put(p.layer().oval(49, 89, 2.4, 2, sage[2]).rect(48, 89, 3, 1, sage[0]).outline(line));

  // Far right: the thin branch down to the thorn, and the long one up to the top corner with its side twigs.
  twig([[197, 35], [202, 43], [206, 50], [213, 56]], olive, 2); twig([[198, 34], [208, 35], [215, 36], [220, 36]], olive, 2); twig([[186, 43], [194, 49], [202, 52]], olive, 2); twig([[195, 33], [195, 28]], olive);
  branch([[191, 76], [195, 70], [199, 61]], [4, 3, 1], rusty);
  grow([[[[137, 105], [144, 101], [151, 96], [158, 90], [164, 87], [171, 90], [178, 91], [184, 86], [188, 79], [192, 74]], [5, 6, 6, 6, 5, 5, 5, 5, 4, 5], dark, 3],
    [[[137, 103], [139, 94], [140, 84], [143, 76], [148, 69], [154, 60], [158, 55], [165, 49], [173, 46], [183, 43], [191, 37], [198, 34], [203, 27], [207, 19], [209, 11]], [4, 4, 4, 4, 4, 5, 5, 5, 3.4, 4, 5, 5, 3, 2.4, 2], sage, 5]]);
  // Right of the middle: the tall branch and its fork.
  grow([[[[125, 59], [131, 51], [139, 45], [146, 39], [150, 36]], [4, 3.4, 3, 2, 2], sage, 6], [[[134, 118], [131, 108], [134, 98], [131, 88], [129, 78], [126, 68], [125, 60], [119, 53], [116, 44], [119, 36], [120, 28], [122, 22], [126, 17]], [7, 7, 7, 6, 6, 5, 5, 4, 4, 4, 3, 3, 2], sage, 5]]);

  /** An open flower of five petals. `few` leaves some off, for one seen from the side. */
  const bloom = (x, y, size, turn = 0, tint = milk, few = 5) => {
    const l = p.layer(), r = size * 0.86, a = (i) => turn + (i * 2 * PI) / 5;
    for (let i = 0; i < few; i++) l.oval(x + r * 0.6 * cos(a(i)), y + r * 0.6 * sin(a(i)), r * 0.44, r * 0.34, cos(a(i) - 0.8) > 0.35 ? tint : white, a(i));
    l.oval(x, y, r * 0.3, r * 0.3, tint);
    for (let i = 0; i < few; i++) l.line([[x + r * 0.3 * cos(a(i) + PI / 5), y + r * 0.3 * sin(a(i) + PI / 5)], [x + r * 0.62 * cos(a(i) + PI / 5), y + r * 0.62 * sin(a(i) + PI / 5)]], tint === pink ? rose : leaf);
    p.put(l.outline(soft).rect(round(x) - 1, round(y) - 1, size > 6 ? 3 : 2, 2, yellow));
  };
  /** A bud on a green cup, pointing along `turn`. */
  const bud = (x, y, turn, tip = white, size = 1) => {
    const l = p.layer(), at = (d) => [x + d * size * cos(turn), y + d * size * sin(turn)];
    l.line([at(2), at(6)], tip, [2.6 * size, 3.4 * size, 1]).line([at(0), at(1.4)], stem, [1, 2.4 * size]); p.put(l.outline(soft));
  };
  const up = -PI / 2;
  for (const [x, y, t, c, z] of [[9, 24, -0.9, pink], [6, 23, -1.9, leaf, 0.7], [5, 28, 2.9, rose], [18, 41, -0.8, leaf, 0.7], [13, 5, 2.4, pink, 1.2], [34, 14, -2, leaf], [37, 13, -1.2, leaf], [47, 11, -2, leaf], [49, 11, 0, red, 0.8], [39, 5, up, red, 0.8], [42, 6, -0.3, red, 0.8], [38, 25, -2.2, white, 1.2], [37, 27, 2.8, white], [24, 29, -2.1, red, 0.8], [40, 43, -2, red, 0.8],
    [60, 26, -2.1, milk, 1.1], [63, 25, up, milk], [66, 26, -1, white, 1.1], [74, 34, -0.4, white, 1.2], [47, 37, 1.8, rose, 0.7], [51, 38, -1.5, rose, 0.7], [56, 41, up, rose, 0.7], [109, 52, -2.5, white, 1.5], [108, 53, 2.8, milk, 1.2], [111, 53, up, milk, 1.1], [114, 55, -1.8, milk, 1.1], [103, 29, 2, leaf, 0.8], [100, 27, up, leaf, 0.7],
    [122, 24, 0.5, rose, 0.8], [122, 28, 0.4, rose, 0.7], [127, 10, up, white, 0.8], [135, 19, up, rose], [132, 21, 1.2, leaf, 0.7], [131, 36, 1.4, leaf], [128, 36, 1.9, leaf], [150, 17, -0.7, white, 1.2], [153, 26, -0.9, milk, 1.2], [153, 27, 0.4, white, 1], [162, 24, 0.1, white, 1.4], [159, 21, -1.1, milk], [143, 41, -1.1, white, 1.1], [152, 36, -1.2, white, 1.3], [138, 47, 0.8, white],
    [165, 38, 0.1, red, 0.7], [181, 56, -0.6, white], [182, 56, 0.5, pink, 0.9], [177, 57, up, white, 0.8], [191, 66, -0.6, white, 1.1], [190, 67, 1.7, pink, 1.2], [168, 64, 0.3, milk, 0.8], [157, 71, -0.6, pink], [157, 73, 0.7, pink, 1.1], [153, 74, 1.4, white], [187, 41, -1.8, red], [189, 40, -0.8, pink], [189, 42, 1, rose], [195, 28, -1.1, pink, 0.9], [208, 11, -2.6, rose], [210, 11, -0.2, rose], [217, 36, -1.1, rose, 1.1], [196, 50, 1.7, pink], [199, 52, 0.6, pink, 0.8],
    [214, 56, -0.4, pink, 1.3], [213, 57, 1.5, pink, 1.3], [211, 57, 2.8, pink, 1.3], [203, 101, -1, white, 1.1], [204, 105, 0.1, white, 1.1], [187, 103, -0.3, rose], [175, 102, 1, rose], [166, 97, 1.7, pink], [161, 101, 0.9, white, 1.2], [159, 102, 2.6, white, 1.1], [158, 106, 1.2, white, 1.1], [148, 83, -0.4, rose], [147, 83, 0.6, red, 0.8], [146, 82, -1.6, leaf, 0.8], [152, 88, -1, rose, 0.9], [156, 87, -0.9, rose, 0.9], [145, 93, -0.2, white, 0.8],
    [82, 66, 2.9, red, 0.8], [84, 71, -0.7, red, 0.8], [83, 72, 0.7, red, 0.8], [33, 69, -1.2, white, 1], [33, 70, 2.6, pink, 0.9], [34, 71, 0.4, pink, 0.8], [44, 112, up, leaf], [46, 113, -0.4, rose, 0.8], [18, 74, 2.8, rose, 1.1]]) bud(x, y, t, c, z);
  for (const f of [[7, 3, 6, 2.4, milk, 3], [27, 34, 8, -1.6], [30, 45, 7, 2.6, milk, 4], [22, 62, 6, -1.4], [24, 70, 6, -1], [35, 84, 7, -2, pink], [41, 85, 7, -1.2, pink], [38, 91, 6, 0.4, pink, 3], [4, 95, 6, -2.2, milk, 4], [11, 100, 6, -1.8], [19, 101, 7, -1.3], [42, 23, 6, -1.4], [72, 28, 7, -1.7], [73, 77, 8, -1.2, milk], [65, 77, 5, 1.8, milk, 3], [61, 97, 7, -2.4, pink, 4], [68, 95, 5, -1.7, milk, 3],
    [84, 90, 6, 1.9, pink, 4], [97, 85, 8, -1.6], [103, 91, 6, 0.4], [124, 82, 8, -1.8], [127, 89, 7, -0.6], [128, 104, 10, -1.5], [139, 104, 6, 0.4, milk, 4], [145, 15, 8, -1.6], [154, 19, 5, -0.2, milk, 3], [92, 22, 7, -1.6], [84, 24, 6, -2.3], [84, 30, 7, 1.2, milk, 4], [111, 30, 9, -1.8, pink], [88, 5, 8, -2.2, pink], [110, 4, 7, -1.2], [122, 3, 8, 0.3], [138, 2, 8, 0.8], [148, 48, 8, -1.6], [159, 47, 6, -0.9, milk, 3], [137, 66, 8, -1.8, pink], [143, 71, 6, 0.2, pink],
    [147, 27, 6, -2, milk, 3], [169, 6, 9, -1.9, pink], [180, 8, 8, -1.4], [204, 53, 8, -1.2, pink], [175, 38, 5, 0, pink, 3], [150, 40, 5, 0.4], [83, 113, 8, -1.6], [96, 114, 7, -1.4], [27, 114, 7, -1.5, pink], [14, 114, 7, -1.7, pink], [156, 112, 6, -1.4], [160, 91, 5, -1, pink]]) bloom(...f);
  return p;
};
