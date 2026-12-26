// After van Gogh's The Starry Night.
import { Pic, hash, smooth } from './kit.mjs';

const navy = '#182063', deep = '#2438a0', blue = '#3560bd', sky = '#5c90d2', pale = '#a3c7e4', cream = '#eef0d0', mint = '#a9d9be', lemon = '#f8ea8a', gold = '#f3c832', amber = '#d98e1c', ink = '#0f1430', pine = '#17352f', moss = '#2f5a42', leaf = '#4b7d4f', bark = '#5b3a2a', rust = '#8a5a34';
const { abs, atan2, cos, floor, hypot, PI, round, sin } = Math;

// Stars: middle, size, and the colours of their rings from the rim inwards.
const warm = [pale, lemon, cream, gold, gold], cool = [pale, mint, cream, lemon];
const stars = [[16, 0, 12, warm], [75, 0, 9, warm], [92, 4, 7, warm], [142, 8, 12, warm], [48, 26, 9, warm], [71, 56, 7, cool], [167, 37, 11, cool], [22, 86, 8, cool], [0, 81, 6, cool], [78, 97, 17, [pale, cream, mint, cream, lemon, gold]]];
const moon = [217, 26];

// The way the paint runs, as lines to follow. Everything between them bends along.
const runs = [
  // The great wave of light, over the top and round into the right-hand coil.
  [[30, 45], [50, 40], [64, 33], [80, 24], [100, 19], [122, 21], [140, 30], [150, 44], [152, 58], [146, 68]], [[46, 50], [62, 42], [80, 33], [98, 28], [118, 29], [134, 37], [143, 49], [143, 61], [134, 69], [124, 69], [117, 62]], [[80, 44], [92, 36], [106, 35], [120, 38], [130, 46], [134, 56], [130, 64], [123, 62], [121, 56]], [[112, 45], [121, 46], [127, 54], [125, 59]],
  // Between the coils, and the left-hand coil sweeping under to the small one.
  [[78, 52], [88, 46], [98, 44], [108, 46], [114, 54], [115, 63], [122, 72], [134, 75], [146, 71]], [[101, 51], [104, 60], [109, 70], [118, 79], [132, 82], [146, 77]], [[98, 50], [98, 62], [102, 74], [112, 84], [128, 88], [144, 83]], [[95, 50], [90, 60], [92, 72], [100, 83], [114, 91], [132, 93], [148, 87]], [[90, 52], [84, 62], [84, 74], [92, 87], [106, 96], [126, 99], [146, 96]],
  [[128, 86], [142, 78], [156, 69], [170, 69], [182, 77], [186, 88], [182, 98], [172, 103]], [[140, 82], [154, 74], [168, 74], [177, 82], [178, 91], [170, 98], [158, 97], [151, 90], [151, 84], [156, 82], [158, 87]], [[158, 78], [168, 80], [172, 88], [166, 93], [159, 91], [156, 87]],
  // The quiet sky along the top and at the left.
  [[-4, 14], [14, 18], [30, 18], [60, 14], [90, 13], [124, 12]], [[28, 6], [60, 6], [84, 12]], [[-4, 28], [10, 37], [24, 43], [34, 44]], [[-4, 38], [14, 47], [34, 50], [50, 47]], [[-4, 50], [12, 56], [28, 58]], [[-4, 62], [14, 66], [28, 65]], [[-4, 73], [14, 76], [28, 74]], [[-4, 95], [14, 98], [28, 100]], [[-4, 105], [14, 106], [28, 113]],
  [[46, 68], [58, 60], [76, 47]], [[48, 80], [62, 71], [82, 58]], [[50, 92], [60, 82], [80, 72]], [[50, 106], [62, 100]],
  // Round the moon, down the right, and the low bank of cloud.
  [[190, -2], [184, 14], [184, 32], [192, 48], [206, 58], [232, 61]], [[150, 16], [163, 18], [178, 27], [182, 46], [196, 63], [232, 67]], [[158, 0], [168, 12]], [[176, 0], [180, 16]], [[150, 26], [155, 44], [164, 55], [180, 56], [194, 68]], [[156, 63], [174, 61], [190, 72], [196, 78]],
  [[84, 112], [112, 104], [140, 105], [166, 105], [184, 97], [198, 83], [214, 75], [234, 69]], [[104, 114], [140, 111], [172, 109], [194, 98], [212, 86], [234, 78]], [[176, 114], [200, 104], [216, 92], [234, 86]],
];

export default (w, h) => {
  // Flat ground first: deep blue above, a lighter one below, and broad bands of light.
  const p = new Pic(w, h, blue);
  p.blob([[-6, -6], [130, -6], [128, 14], [104, 14], [84, 19], [66, 29], [52, 36], [34, 41], [16, 38], [-6, 24]], deep).blob([[150, -6], [186, -6], [180, 18], [182, 34], [178, 26], [164, 20], [150, 20]], deep).curve([[140, 22], [152, 34], [156, 48], [154, 60]], deep, 6);
  p.curve([[-4, 38], [14, 48], [34, 48], [52, 43], [68, 35], [86, 27], [104, 23], [124, 26], [138, 35], [146, 48], [143, 61], [134, 68], [124, 68]], sky, [9, 11, 11, 13, 15, 14, 12, 11, 9]).curve([[-4, 64], [14, 68], [30, 67]], sky, 15);
  p.curve([[101, 49], [94, 53], [88, 64], [90, 76], [100, 87], [116, 93], [134, 90], [150, 82], [164, 73], [175, 77], [179, 87], [172, 96], [160, 96], [152, 89], [154, 83]], sky, [4, 11, 13, 11, 10, 11, 10, 8, 4]).curve([[102, 52], [106, 64], [114, 76], [130, 81]], sky, [3, 6, 5, 3]).curve([[112, 46], [122, 47], [128, 55], [124, 61]], sky, 5);
  // The brightest paint, along the middle of those bands.
  p.curve([[52, 41], [68, 33], [86, 26], [104, 23], [122, 25], [136, 33]], pale, [2, 5, 6, 5, 2]).curve([[144, 44], [145, 54], [140, 64], [130, 68]], pale, [2, 5, 4, 2]).curve([[-4, 41], [12, 49], [32, 49]], pale, 4).curve([[90, 60], [89, 70], [94, 80], [106, 89], [122, 92]], pale, [2, 5, 5, 4, 2]).curve([[108, 68], [116, 77], [128, 81]], pale, [1, 4, 2]).curve([[156, 72], [170, 74], [178, 84], [174, 93], [164, 97], [154, 92]], pale, [2, 5, 5, 4, 3]).curve([[-4, 66], [14, 70], [28, 68]], pale, 4);
  p.curve([[76, 54], [90, 45], [104, 42], [114, 49], [116, 60], [121, 70], [133, 74], [146, 70]], deep, [4, 6, 4, 5, 4, 3]).curve([[48, 80], [62, 70], [76, 62]], deep, 11).curve([[96, 96], [118, 100], [140, 97]], deep, 3).curve([[186, 98], [189, 86], [184, 74]], deep, 5).curve([[2, 52], [22, 58]], deep, 3);
  // The bank of cloud.
  p.blob([[84, 116], [100, 107], [130, 104], [160, 106], [182, 98], [196, 84], [212, 76], [236, 67], [236, 96], [200, 116]], pale).blob([[120, 116], [150, 109], [178, 105], [194, 95], [208, 84], [236, 75], [236, 84], [214, 94], [196, 110], [180, 116]], cream).blob([[-4, 105], [8, 104], [20, 110], [26, 116], [-4, 116]], mint);

  // Which way the paint runs at a dot: the nearest lines decide, and stars and moon turn it round themselves.
  const marks = runs.flatMap((r) => { const s = smooth(r, false, 5); return s.slice(1).map(([x, y], i) => { const a = 2 * atan2(y - s[i][1], x - s[i][0]); return [x, y, cos(a), sin(a)]; }); });
  const rounds = [...stars.map(([x, y, r]) => [x, y, r]), [...moon, 33]], way = new Map();
  const flow = (x, y) => {
    const key = floor(y / 2) * 999 + floor(x / 2); if (way.has(key)) return way.get(key);
    let c = 0, s = 0;
    for (const [u, v, a, b] of marks) { const k = 1 / ((u - x) ** 2 + (v - y) ** 2 + 2) ** 2; c += a * k; s += b * k; }
    const n = hypot(c, s) || 1; c /= n; s /= n;
    for (const [u, v, r] of rounds) { const k = 1.6 * Math.max(0, 1 - (hypot(x - u, y - v) - r) / 7) ** 2, a = 2 * atan2(x - u, v - y); c += k * cos(a); s += k * sin(a); }
    const a = atan2(s, c) / 2; way.set(key, a); return a;
  };
  // Strokes: lines that follow it at an even distance from each other, cut into dashes. The ground says which colours, and light paint goes on thicker.
  const inks = { [deep]: [blue, navy, blue, deep, sky], [blue]: [sky, deep, sky, deep, blue], [sky]: [pale, blue, cream, pale, deep], [pale]: [cream, sky, cream, mint, blue], [cream]: [pale, lemon, cream, sky, mint], [mint]: [lemon, cream, sky] };
  const ground = p.layer().put(p), full = p.layer(), tight = p.layer(), at = (x, y) => ground.get(round(x), round(y));
  const trace = (x, y, side) => { const out = []; let a = flow(x, y) + (side < 0 ? PI : 0); for (let k = 0; k < 26; k++) { const b = flow(x, y); a = cos(b - a) < 0 ? b + PI : b; x += cos(a); y += sin(a); if (x < -3 || y < -3 || x > w + 2 || y > h + 2 || tight.has(round(x), round(y))) break; out.push([x, y]); } return out; };
  let count = 0;
  for (let y = 0; y < h; y++) for (let x = (y * 7) % 5; x < w; x += 5) {
    if (full.has(x, y)) continue;
    const path = [...trace(x, y, -1).reverse(), [x, y], ...trace(x, y, 1)], thick = ![deep, blue].includes(at(x, y)); if (path.length < 5) continue;
    count++;
    for (let i = 0, k = 0; i < path.length - 2; k++) {
      const n = 6 + floor(hash(count, k, 0, 3) * 5), bit = path.slice(i, i + n), [u, v] = bit[floor(bit.length / 2)], set = inks[at(u, v)] ?? inks[blue], c = set[(count + k) % set.length], flat = abs(bit.at(-1)[0] - bit[0][0]) > abs(bit.at(-1)[1] - bit[0][1]);
      if (bit.length > 2) p.line(bit, c); if (bit.length > 3 && thick) p.line(bit.slice(0, -1).map(([s, q]) => (flat ? [s, q + 1] : [s + 1, q])), c);
      i += n + 1;
    }
    for (const [u, v] of path) { full.oval(u, v, thick ? 2.9 : 2.2, thick ? 2.9 : 2.2, ink); tight.oval(u, v, thick ? 1.8 : 1.2, thick ? 1.8 : 1.2, ink); }
  }

  // The curl at the heart of the small coil, and of the two big ones, laid on by hand.
  for (const [c, line, wide] of [[deep, [[152, 80], [160, 77], [169, 80], [172, 87], [168, 93], [161, 93], [157, 89]], 2], [pale, [[151, 90], [151, 84], [155, 81], [160, 82], [162, 86], [160, 89]], 2], [cream, [[155, 92], [163, 95], [171, 93], [174, 86]], 1.8], [cream, [[153, 88], [153, 85], [156, 83]], 1], [sky, [[164, 82], [167, 86], [165, 90]], 2], [pale, [[118, 49], [124, 52], [125, 58]], 1.8], [cream, [[100, 50], [96, 55], [94, 61]], 1.8], [pale, [[102, 52], [104, 60], [108, 68]], 1.8]]) p.curve(line, c, wide);

  /** A star: flat rings from the outside in, and on every seam between two of them a circle of strokes. */
  const ring = (x, y, k, c, n, turn, long = 0.6, wide = 1) => { for (let i = 0; i < n; i++) { const a = ((i + turn) / n) * 2 * PI; p.line(Array.from({ length: 7 }, (_, j) => { const s = a + ((long * 2 * PI) / n) * (j / 6); return [x + k * cos(s), y + k * sin(s)]; }), c, wide); } };
  const star = (x, y, r, tones) => {
    const s = r / tones.length, n = round(5 + r * 0.55);
    ring(x, y, r + 2.6, sky, n, 0.5, 0.6, 1.6);
    ring(x, y, r - 0.4, tones[0], n, 0, 0.8, 2.6);
    tones.forEach((c, i) => i && p.oval(x, y, r - i * s, r - i * s, c));
    tones.slice(1).forEach((c, i) => ring(x, y, r - (i + 0.5) * s, i ? c : tones[2], round(5 + (r - i * s) * 0.5), i * 0.37, i ? 0.6 : 0.4));
    p.oval(x, y, 1, 1, amber);
  };
  for (const [x, y, r, c] of stars) star(x, y, r, c);
  // The moon in its great halo.
  star(...moon, 33, [pale, mint, cream, lemon, cream, lemon]);
  p.oval(...moon, 14, 14, gold).ring(...moon, 14, 14, amber).oval(222, 24, 10, 10, lemon).ring(222, 24, 10, 10, amber);
  for (const k of [3, 6]) ring(222, 24, k, cream, k + 2, 0.2);
  p.curve([[206, 20], [205, 27], [208, 34], [214, 38]], lemon).curve([[209, 18], [208, 27], [212, 34], [219, 37]], amber);

  // The dark hill at the lower right.
  const hill = p.layer().blob([[190, 118], [200, 112], [209, 109], [210, 103], [221, 100], [220, 95], [236, 90], [236, 118]], navy);
  for (let i = 0; i < 9; i++) hill.curve([[200 + i * 4, 118], [203 + i * 4, 112], [208 + i * 4, 106 - (i % 3) * 2]], i % 2 ? deep : ink);
  p.put(hill.outline(ink).outline(ink), 0, 0);

  // The cypress: flames of dark green and brown, one behind another.
  const flame = (points, veins) => { const l = p.layer().poly(smooth(points, true, 6), pine), lines = p.layer(); veins.forEach((v, i) => lines.curve(v, [moss, bark, leaf, ink, rust][i % 5])); l.put(lines, 0, 0, { only: (x, y) => l.has(x, y) }); p.put(l.outline(ink)); };
  flame([[37, -5], [38, 2], [40, 8], [39, 18], [37, 28], [38, 36], [42, 44], [44, 54], [44, 70], [46, 84], [47, 118], [28, 118], [34, 90], [35, 70], [37, 54], [37, 46], [35, 36], [35, 24], [36, 12], [37, 4]], [[[38, 4], [38, 16], [36, 28], [37, 38], [41, 48], [42, 62], [43, 84], [44, 114]], [[37, 12], [36, 22], [36, 32]], [[39, 46], [40, 62], [39, 84], [40, 114]], [[41, 60], [41, 84], [42, 114]], [[38, 52], [38, 70], [36, 90], [37, 114]]]);
  flame([[27, 50], [28, 60], [31, 70], [34, 80], [35, 96], [36, 118], [26, 118], [29, 100], [28, 84], [26, 70], [26, 60]], [[[27, 56], [29, 74], [32, 92], [33, 114]], [[28, 72], [30, 88], [31, 114]], [[33, 84], [34, 98], [35, 114]]]);
  flame([[34, 52], [36, 62], [37, 74], [39, 90], [39, 118], [32, 118], [33, 92], [32, 76], [33, 62]], [[[34, 58], [35, 74], [36, 92], [36, 114]], [[34, 70], [34, 90], [34, 114]], [[37, 82], [38, 98], [38, 114]]]);
  flame([[48, 72], [50, 82], [50, 94], [54, 118], [42, 118], [45, 100], [47, 88]], [[[48, 78], [48, 96], [50, 114]], [[47, 90], [46, 104], [46, 114]], [[49, 86], [50, 100], [52, 114]]]);
  flame([[29, 88], [32, 98], [37, 106], [42, 118], [23, 118], [25, 104], [28, 96]], [[[29, 94], [31, 104], [36, 114]], [[28, 98], [27, 106], [26, 114]], [[30, 102], [32, 114]]]);
  flame([[44, 92], [46, 104], [48, 118], [38, 118], [42, 104]], [[[44, 98], [45, 114]], [[43, 104], [42, 114]]]);
  return p;
};
