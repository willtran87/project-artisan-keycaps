// Our own: a truffle pig at work, in crayon on dark paper, with the ground cut open to show what it smells.
import { Pic, hash, mix, noise, smooth } from '../kit.mjs';

export const shows = 'A pig in pink crayon noses after truffles under an oak at night, while a mole makes off with one.';

const { PI, cos, floor, round, sin } = Math;
const night = '#1d2029', soil = '#262a35', line = '#3a4050', dim = '#565d70', pale = '#a7abb6', white = '#f4f4f4', pink = '#e8bdb9', rose = '#c98f90', wine = '#7a5560', plum = '#453843', gold = '#f2cf7a', amber = '#b98a4c';

/** A crayon line: thick and waxy, with the paper showing through where the hand was light. */
function draw(p, pts, c, wide = 2.4, seed = 1, closed = false) {
  const l = p.layer(), s = smooth(pts, closed, 8); if (closed) s.push(s[0]);
  l.line(s, c, wide);
  for (let i = 0; i < l.px.length; i++) if (l.px[i] && noise((i % l.w) / 2.4, floor(i / l.w) / 2.4, 3, seed) < 0.19) l.px[i] = null;
  return p.put(l);
}
/** The side of the crayon over a patch: soft strokes along a slant. */
function rub(p, pts, c, { lean = 0.6, gap = 4, on = 2, seed = 1 } = {}) {
  const l = p.layer().blob(pts, c);
  for (let y = 0; y < p.h; y++) for (let x = 0; x < p.w; x++) if (l.has(x, y)) { const s = y + x * lean + noise(x / 12, y / 12, 2, seed) * 4, k = floor(s / gap); if (s - k * gap < on && noise(x / 7, k, 4, seed) > 0.3) p.dot(x, y, c); }
  return p;
}

export default (w, h) => {
  const p = new Pic(w, h, night);
  // Two hills and a small wood, far off and lightly drawn.
  for (const [pts, c, s] of [[[[-4, 58], [22, 46], [46, 50], [70, 62]], line, 1], [[[140, 66], [160, 52], [186, 50], [214, 60], [264, 52]], line, 2]]) draw(p, pts, c, 2, s);
  for (const [x, y, n] of [[8, 82, 34], [22, 82, 44], [38, 82, 28], [172, 82, 26], [184, 82, 36]]) draw(p, [[x, y], ...Array.from({ length: 9 }, (_, i) => [x + (i & 1 ? 1 : -1) * (9 - i) * n * 0.03, y - 5 - (i * (n - 8)) / 9]), [x, y - n]], dim, 2, x);
  // The moon and the stars: rough, but where they should be.
  p.oval(168, 20, 11, 11, '#343947').oval(172, 17, 10, 10, night); draw(p, [[165, 9], [158, 15], [157, 24], [163, 31], [172, 32], [178, 28], [169, 27], [163, 21], [162, 14], [166, 9]], white, 2, 5);
  for (const [x, y, b] of [[10, 12, 1], [30, 26, 0], [44, 8, 0], [64, 16, 1], [92, 8, 0], [118, 14, 1], [140, 34, 0], [148, 10, 0], [192, 32, 0], [20, 34, 0], [132, 24, 0]]) if (b) p.line([[x - 3, y], [x + 3, y]], pale).line([[x, y - 3], [x, y + 3]], pale).rect(x, y, 1, 1, white); else p.rect(x, y, 2, 2, pale);

  // The ground, cut open. It dips where the digging is.
  const top = (x) => 82 + 0.8 * sin(x / 13) + 13 * Math.exp(-(((x - 152) / 9) ** 2)) - 4 * Math.exp(-(((x - 172) / 5) ** 2));
  for (let x = 0; x < w; x++) for (let y = round(top(x)); y < h; y++) p.dot(x, y, soil);
  for (let i = 0; i < 46; i++) { const x = hash(i, 1, 8, 1) * w, y = 89 + hash(i, 2, 8, 1) * 24, n = 5 + hash(i, 3, 8, 1) * 10; if (y > top(x) + 5) p.line([[x, y], [x + n, y - 1]], line, 1.6); }
  for (const [x, y, r] of [[122, 110, 3], [128, 92, 2], [222, 110, 3], [172, 108, 2], [86, 90, 2]]) p.ring(x, y, r * 1.4, r, dim);
  draw(p, Array.from({ length: 30 }, (_, i) => [i * 9 - 2, top(i * 9 - 2)]), pale, 2.4, 7);
  for (let i = 0; i < 42; i++) { const x = round(hash(i, 4, 8, 1) * w); if (x > 138 && x < 166) continue; const y = round(top(x)); p.line([[x, y], [x + (i % 3) - 1, y - 4 - (i % 4)]], i % 3 ? dim : pale); }

  // The oak at the right: trunk, boughs, roots, and the last leaves.
  const oak = (pts, a, b, s) => { p.curve(pts, '#2b2f3b', [a, b]); };
  oak([[224, 86], [222, 60], [226, 30], [224, -4]], 22, 13); oak([[226, 40], [208, 22], [190, 14]], 8, 3); oak([[228, 32], [244, 18], [264, 14]], 9, 5); oak([[222, 52], [240, 44], [252, 36]], 5, 3);
  rub(p, [[224, 84], [236, 84], [233, 50], [233, 10], [226, 10], [226, 50]], line, { lean: 3, gap: 5, on: 2 });
  draw(p, [[206, 84], [212, 76], [213, 58], [216, 42], [206, 26], [190, 16]], pale, 2.6, 11); draw(p, [[191, 12], [208, 18], [218, 28], [219, 12], [217, -2]], pale, 2.4, 12);
  draw(p, [[242, 84], [235, 74], [233, 56], [240, 48], [253, 38]], pale, 2.6, 13); draw(p, [[252, 34], [240, 41], [234, 44], [234, 34], [246, 22], [262, 18]], pale, 2.4, 14); draw(p, [[262, 11], [244, 14], [231, 26], [232, 10], [231, -2]], pale, 2.4, 15);
  for (const pts of [[[222, 72], [221, 60], [224, 50]], [[227, 78], [228, 64]], [[225, 40], [226, 28], [225, 14]]]) draw(p, pts, dim, 2, 16);
  for (const [i, pts] of [[[212, 86], [202, 93], [188, 93], [180, 100]], [[218, 88], [214, 98], [220, 108], [216, 118]], [[230, 88], [236, 95], [250, 95], [262, 97]], [[236, 86], [248, 90], [262, 88]]].entries()) draw(p, pts, i % 2 ? dim : pale, 2.4, 17 + i);
  const leaf = (x, y, a, c) => { const at = (u, v) => [x + u * cos(a) - v * sin(a), y + u * sin(a) + v * cos(a)]; p.line([at(-9, 0), at(0, 0)], pale); for (const [u, v, q] of [[-4, 0, 2.2], [-1, -2.4, 2.2], [-1, 2.4, 2.2], [3, -2, 2.2], [3, 2, 2.2], [6, 0, 2]]) p.oval(...at(u, v), q, q, c); p.line([at(-5, 0), at(3, 0)], mix(c, night, 0.45)); };
  for (const [x, y, a, c] of [[188, 22, 1.3, amber], [200, 28, 1.8, rose], [198, 9, -0.6, amber], [210, 10, 0.5, wine], [243, 30, 1.6, amber], [254, 26, 1.1, rose], [250, 6, -0.4, amber], [213, 66, 2.6, wine], [200, 62, 0.4, amber], [186, 78, 0.1, rose], [252, 79, 0.2, amber]]) leaf(x, y, a, c);
  // A lantern on the low bough.
  for (let r = 13; r > 5; r -= 4) for (let k = 0; k < 14; k++) { const a = (k / 14) * 2 * PI + r; p.line([[252 + r * cos(a), 55 + r * sin(a)], [252 + (r + 2) * cos(a), 55 + (r + 2) * sin(a)]], r > 10 ? '#4b4338' : amber); }
  p.line([[252, 38], [252, 47]], pale).rect(248, 49, 9, 12, gold).rect(251, 52, 3, 7, white); draw(p, [[247, 48], [257, 48], [257, 61], [247, 61], [247, 48]], white, 2, 23); p.ring(252, 46, 3, 2.4, white);

  // The pig. First its colour, rubbed on, then the lines.
  const body = [[51, 56], [54, 40], [66, 28], [84, 23], [104, 26], [118, 34], [128, 48], [126, 64], [112, 72], [88, 76], [66, 73], [54, 68]], head = [[110, 44], [118, 36], [130, 38], [140, 50], [148, 66], [158, 76], [157, 84], [149, 88], [138, 82], [126, 78], [114, 70], [108, 56]];
  const paint = p.layer().blob(body, plum).blob(head, plum); for (const x of [57, 73, 98, 112]) paint.poly([[x, 60], [x + 13, 60], [x + 11, 82], [x + 1, 82]], plum); p.put(paint);
  rub(p, body, wine, { lean: -0.5, gap: 5, on: 3, seed: 3 }); rub(p, [[60, 36], [80, 25], [104, 27], [116, 36], [100, 36], [80, 36]], rose, { lean: -0.2, gap: 5, on: 3, seed: 5 }); rub(p, [[114, 44], [124, 38], [134, 46], [146, 66], [136, 68], [120, 62]], wine, { lean: -0.9, gap: 5, on: 3, seed: 8 });
  for (const [a, b, c, d] of [[72, 73, 74, 80], [111, 72, 112, 80]]) draw(p, [[a, b - 6], [c, d], [c + 9, d + 1], [a + 11, b - 4]], rose, 2.4, a);
  draw(p, [[116, 34], [104, 26], [84, 22], [66, 27], [54, 40], [50, 56], [54, 68], [56, 76], [57, 82], [69, 82], [70, 75], [84, 77], [98, 75], [99, 82], [110, 82], [112, 73]], pink, 3, 31);
  draw(p, [[112, 72], [124, 78], [138, 83], [147, 88]], pink, 3, 32); draw(p, [[128, 37], [138, 48], [146, 62], [155, 73]], pink, 3, 33);
  // Snout, ears, one eye that is shut with pleasure, and the tail.
  p.oval(153, 81, 4.6, 8, rose, 0.75); draw(p, [[159, 74], [160, 80], [156, 87], [150, 90], [146, 86], [148, 79], [154, 74]], white, 2.4, 34, true); p.rect(151, 83, 2, 3, night).rect(155, 79, 2, 3, night);
  p.blob([[112, 36], [126, 30], [138, 34], [136, 46], [130, 56], [122, 46]], wine); rub(p, [[116, 37], [126, 32], [135, 36], [130, 50]], rose, { gap: 4, on: 2, seed: 4 }); draw(p, [[111, 37], [124, 30], [138, 33], [137, 45], [130, 57], [123, 47], [111, 37]], pink, 2.8, 35);
  p.curve([[136, 63], [138, 60], [142, 61], [143, 64]], white, 1.8); draw(p, [[136, 78], [140, 75], [146, 76]], rose, 2, 36); p.oval(134, 71, 3, 2, rose);
  draw(p, [[50, 50], [42, 48], [36, 42], [40, 36], [46, 40], [42, 47], [34, 50], [28, 46], [27, 40]], pink, 2.6, 37);
  for (const [a, b, c, d] of [[70, 40, 74, 37], [82, 48, 86, 45], [94, 40, 98, 37], [76, 60, 80, 57], [96, 58, 100, 55], [62, 54, 66, 51]]) p.line([[a, b], [c, d]], rose, 1.6);

  // Truffles in the dark, each cut to show its marbling, and the smell that goes up from the best.
  const truffle = (x, y, r, s, cut) => {
    const pts = Array.from({ length: 11 }, (_, i) => { const a = (i / 11) * 2 * PI, k = r * (0.92 + 0.2 * hash(i, s, 2, 2)); return [x + k * 1.12 * cos(a), y + k * sin(a)]; });
    p.blob(pts, cut ? wine : '#3b2f36');
    if (cut) for (const m of [[[-0.8, -0.2], [-0.4, -0.5], [-0.1, -0.1], [0.3, -0.6], [0.8, -0.3]], [[-0.7, 0.4], [-0.2, 0.3], [0.1, 0.6], [0.5, 0.2], [0.8, 0.3]], [[0, -0.1], [0, 0.5]]]) p.curve(m.map(([u, v]) => [x + u * r, y + v * r]), pink);
    else for (let i = 0; i < 7; i++) { const a = i * 2.4, k = r * 0.24 * Math.sqrt(i * 1.6); p.rect(round(x + k * cos(a) * 1.1) - 1, round(y + k * sin(a)) - 1, 2, 2, i % 3 ? wine : rose); }
    draw(p, pts, cut ? white : pale, 2, s, true);
  };
  truffle(149, 105, 8, 3, true); truffle(104, 102, 8.5, 5); truffle(78, 107, 5.5, 9); truffle(200, 105, 6.5, 8); truffle(246, 106, 7, 6);
  for (const [x, y] of [[157, 99], [163, 97]]) p.curve([[x, y], [x + 2, y - 4], [x - 1, y - 8], [x + 1, y - 12]], pink, 1.6);
  for (const [x, y] of [[168, 72], [174, 66], [166, 64], [178, 74], [172, 60]]) p.rect(x, y, 3, 2, pale);
  // The mole, on its way out along its own tunnel.
  p.blob([[-20, 95], [30, 92], [58, 93], [68, 102], [60, 112], [30, 114], [-20, 114]], '#12141a'); draw(p, [[-4, 94], [30, 92], [58, 93], [68, 102], [60, 112], [30, 114], [-4, 114]], dim, 2, 41);
  p.blob([[30, 109], [33, 101], [42, 96], [54, 98], [60, 105], [58, 111], [44, 112]], '#4d5569'); rub(p, [[34, 102], [42, 97], [54, 99], [50, 104]], dim, { lean: -0.3 });
  draw(p, [[27, 107], [33, 100], [42, 96], [54, 98], [60, 105], [58, 111], [44, 112], [34, 111], [27, 108]], pale, 2, 42); p.line([[60, 107], [64, 104]], pink, 1.8).oval(26, 107, 2, 1.8, pink).line([[33, 104], [36, 104]], white, 1.6);
  truffle(16, 104, 6, 8); p.oval(24, 111, 3, 1.8, rose).oval(20, 98, 2.4, 1.8, rose).line([[34, 101], [22, 98]], pale, 1.8); for (const x of [40, 53]) p.oval(x, 112, 3, 1.4, rose);
  return p;
};
