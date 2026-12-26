// Our own: pine and crane, as on the old playing cards, with a red moon coming up out of the sea.
import { Pic, bands, hash, mix, shades, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A crane flies over a great red moon that rises from a black sea, and another watches under an old pine.';

const { PI, abs, cos, hypot, round, sin } = Math;
const red = shades('#c72c1b'), pale = '#d5d2cd', paper = '#e4e1da', light = '#f6f3ec', ink = '#181717', coal = '#2b2726', soot = '#453d3a', stone = '#a9a39b', wine = '#7d1a14', gold = '#d9a441';

/** A cushion of pine needles: a fan of lines on black, the way the cards have it. */
function fan(p, x, y, r, seed) {
  const l = p.layer(), pts = [[x - r * 0.7, y + r * 0.22]]; for (let i = 0; i <= 10; i++) { const a = PI + (i / 10) * PI; pts.push([x + r * cos(a), y + r * 0.95 * sin(a)]); if (i < 10) { const b = PI + ((i + 0.5) / 10) * PI; pts.push([x + r * 0.92 * cos(b), y + r * 0.87 * sin(b)]); } } pts.push([x + r * 0.7, y + r * 0.22]);
  l.poly(pts, ink);
  for (let i = 1; i < 10; i++) { const a = PI + (i / 10) * PI, c = (i + seed) % 3 === 0 ? red[4] : soot; l.line([[x + r * 0.3 * cos(a), y + r * 0.3 * sin(a)], [x + r * 0.8 * cos(a), y + r * 0.78 * sin(a)]], c); }
  l.oval(x, y, r * 0.18, r * 0.14, red[3]).outline(paper); p.put(l);
}
/** A long bank of cloud with round ends, in steps. */
const bank = (p, rows, c) => { for (const [x0, x1, y] of rows) p.rect(x0 + 2, y, x1 - x0 - 4, 5, c).rect(x0, y + 1, x1 - x0, 3, c).rect(x0 + 1, y, x1 - x0 - 2, 5, c); };

export default (w, h) => {
  const p = new Pic(w, h, bands([pale, paper, paper, '#ece8df'], (x, y) => y / 92, { soft: 0.6 }));
  // Bars of red cloud behind everything.
  bank(p, [[-6, 70, 40], [18, 96, 45], [-6, 60, 50]], red[4]); bank(p, [[60, 128, 66], [84, 150, 71]], red[5]); bank(p, [[96, 146, 30]], red[5]);
  // The moon, with quiet seas of its own.
  p.oval(188, 62, 51, 51, red[4]);
  p.each((c, x, y) => (c === red[4] && hypot(x - 188, y - 62) <= 51.4 && x > 134 && hypot(x - 181, y - 55) > 50 ? red[3] : c));
  for (const [x, y, a, b] of [[160, 40, 11, 7], [172, 74, 15, 6], [214, 82, 12, 5], [218, 34, 9, 6], [152, 62, 6, 4], [200, 24, 7, 3]]) p.oval(x, y, a, b, red[3]).oval(x - 1, y - 1, a * 0.7, b * 0.55, mix(red[3], red[4], 0.5));
  bank(p, [[204, 266, 68], [186, 240, 73]], paper); bank(p, [[116, 164, 80]], paper); bank(p, [[222, 266, 20]], red[5]);

  // The sea, black, with the moon in long bars on it, and far islands.
  p.rect(0, 92, w, 23, ink).rect(0, 92, w, 1, soot);
  part(p, (l) => l.blob([[226, 94], [232, 84], [240, 80], [248, 84], [262, 82], [270, 94]], coal).each((c, x, y) => (y > 91 ? null : c)), null); for (const [x, y] of [[238, 80], [252, 82]]) p.rect(x, y - 5, 1, 6, ink).oval(x + 1, y - 6, 4, 1.6, ink).oval(x - 1, y - 3, 3, 1, ink);
  for (let y = 93; y < h; y++) { const t = (y - 92) / 23, n = 46 - 12 * sin(t * 3) - t * 10, off = 5 * sin(y * 1.9); if (y % 3 === 0) continue; p.rect(round(188 - n + off), y, round(n * 2), 1, y % 3 === 1 ? red[4] : red[3]); }
  for (let i = 0; i < 32; i++) { const x = round(hash(i, 1, 2, 2) * w), y = 95 + round(hash(i, 2, 2, 2) * 18), n = 5 + round(hash(i, 3, 2, 2) * 12); if (abs(x + n / 2 - 188) > 52) p.rect(x, y, n, 1, i % 4 ? soot : stone); }
  for (const [x, y, n] of [[162, 98, 20], [196, 104, 26], [176, 110, 16], [206, 95, 12]]) p.rect(x, y, n, 1, paper);

  // The crane on the wing: the far wing, legs, body and neck, then the near wing.
  const wing = (S, W, T, back, tone, seed) => part(p, (l) => {
    const bone = smooth([S, W, T], false, 10), n = 15; for (let i = 0; i < n; i++) { const t = i / (n - 1), b = bone[round(t * (bone.length - 1))], a = back[0] + (back[1] - back[0]) * t, long = back[2] + (back[3] - back[2]) * sin(t * PI * 0.62), end = [b[0] + long * cos(a), b[1] + long * sin(a)]; l.line([b, end], t < 0.42 ? ink : tone, [5, 3.6, 1.6]); if (t >= 0.42 && i % 2) l.line([[b[0] + 3 * cos(a), b[1] + 3 * sin(a)], end], stone); else if (t < 0.42 && i % 2) l.line([[b[0] + 4 * cos(a), b[1] + 4 * sin(a)], end], soot); }
    l.curve([S, W, T], tone, [9, 7, 3]);
  }, ink);
  wing([188, 52], [176, 34], [170, 12], [0.7, -0.6, 17, 22], pale, 1);
  p.line([[208, 59], [238, 66]], ink, 2).line([[208, 61], [234, 69]], ink, 2).line([[238, 66], [243, 66]], ink).line([[234, 69], [239, 70]], ink);
  part(p, (l) => l.curve([[182, 55], [168, 55], [156, 49], [144, 48]], ink, [8, 5, 4, 4]).blob([[180, 52], [192, 48], [206, 53], [216, 60], [204, 64], [190, 63], [181, 59]], light).each((c, x, y) => (c === light && y > 60 ? stone : c)).oval(143, 47, 4, 3, light).rect(140, 44, 6, 2, red[5]).poly([[140, 46], [129, 49], [140, 50]], gold), ink); p.dot(142, 47, ink);
  wing([190, 54], [204, 34], [230, 16], [1.05, 0.15, 19, 27], light, 2);

  // The old pine, and the shore of rock that it grows out of.
  part(p, (l) => l.curve([[10, 98], [22, 78], [16, 56], [30, 36], [58, 24], [96, 20], [128, 10]], coal, [21, 16, 14, 11, 8, 6, 3]).curve([[18, 58], [4, 44], [-8, 40]], coal, [9, 6]).curve([[52, 26], [70, 36], [90, 38]], coal, [6, 3]).curve([[34, 34], [30, 16], [38, 2]], coal, [8, 4]), ink);
  // Its bark, in plates.
  for (const [x, y] of [[12, 88], [20, 84], [15, 78], [23, 74], [16, 68], [20, 62], [13, 58], [20, 52], [25, 44], [33, 36], [42, 31], [52, 27]]) p.curve([[x - 3, y], [x, y - 3], [x + 3, y - 1], [x + 3, y + 2]], wine).dot(x - 2, y - 2, red[4]);
  part(p, (l) => l.blob([[-10, 88], [6, 86], [20, 90], [34, 88], [48, 95], [72, 100], [96, 104], [104, 109], [92, 124], [-10, 124]], coal).each((c, x, y) => (y < 91 + x * 0.12 ? soot : (x + y * 3) % 23 < 5 && y > 98 ? ink : c)), ink);
  for (const [x, y, r] of [[4, 44, 13], [96, 40, 12], [78, 38, 10], [128, 14, 12], [112, 18, 13], [92, 20, 14], [38, 8, 14], [18, 14, 13], [70, 22, 15], [54, 12, 13], [-2, 26, 14]]) fan(p, x, y, r, round(x + 40));

  // The other crane, in the shallows, looking up.
  p.line([[84, 88], [83, 106]], stone).line([[89, 88], [91, 97], [89, 106]], stone); for (const [x, y, n] of [[78, 107, 11], [84, 107, 11], [76, 110, 20]]) p.rect(x, y, n, 1, paper);
  part(p, (l) => { l.blob([[70, 84], [76, 75], [88, 72], [98, 74], [97, 82], [88, 89], [76, 90]], light).each((c, x, y) => (y > 85 ? stone : c)); l.blob([[78, 82], [70, 82], [62, 88], [60, 96], [68, 95], [76, 91], [82, 88]], ink); l.curve([[94, 78], [101, 70], [98, 62], [104, 54]], ink, [7, 4.6, 4, 4]).oval(105, 52, 4, 3, light).rect(102, 48, 6, 2, red[5]).poly([[108, 50], [119, 46], [109, 54]], gold); l.outline(ink); }, paper);
  p.dot(106, 51, ink); for (const [a, b] of [[[80, 78], [88, 80]], [[78, 82], [85, 84]]]) p.line([a, b], stone); for (const [a, b] of [[[66, 88], [63, 94]], [[71, 87], [68, 93]]]) p.line([a, b], soot);
  return p;
};
