// Our own: a dyers' yard at dusk, with the day's blue cloths out in the wind.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { hills, part } from '../bits.mjs';

export const shows = 'Long patterned blue cloths drying in a dyers\' yard at dusk, and a goose that fell in the vat.';

const ink = '#141735', navy = '#1f2449', c1 = '#282e57', c2 = '#3b4271', c3 = '#4a5288', c4 = '#6b74ae', c5 = '#a3aad4', white = '#e8eaf5', rose = '#e6c6c6', warm = '#f4c988', wood = shades('#8c6f72'), clay = shades('#a8776a'), earth = ['#6c6793', '#5d5a87', '#4e4d7a', '#41416b'], skin = '#d9a488';
const { abs, floor, hypot, round, sin, PI } = Math, mod = (a, n) => ((a % n) + n) % n;

// What is dyed into each cloth: a sum of the place across (u) and down (v), 0 for the ground and 1 for the pattern.
const hooks = (u, v) => { const n = 8, i = floor(u / n), j = floor(v / n), x = mod(u, n) - 3.5, y = mod(v, n) - 3.5, s = (i + j) % 2 ? 1 : -1; return abs(hypot(x * s + 3.9, y + 3.9) - 3.9) < 0.62 || abs(hypot(x * s - 3.9, y - 3.9) - 3.9) < 0.62 ? 1 : 0; };
const knots = (u, v) => { const j = floor(v / 13), d = hypot(mod(u + (j % 2) * 6.5, 13) - 6, mod(v, 13) - 6); return d < 1.3 || abs(d - 4) < 0.8 ? 1 : 0; };
const waves = (u, v) => { const j = floor(v / 7), d = hypot(mod(u + (j % 2) * 7, 14) - 6.5, mod(v, 7) - 7); return abs(d - 6.6) < 0.6 || abs(d - 3) < 0.6 ? 1 : 0; };
const bars = (u, v) => (mod(v, 16) < 3 || mod(v, 16) === 5 ? 1 : mod(v, 16) > 9 && mod(v, 16) < 13 && mod(u, 5) < 2 ? 1 : 0);
const suns = (u, v) => { const d = hypot(u - 12, mod(v, 27) - 13); return d < 2 || abs(d - 5) < 0.9 || (abs(d - 9.4) < 0.8) ? 1 : 0; };
const plain = (u, v) => (v > 60 || (v > 54 && (round(u) + v) % 2) ? 1 : 0);

/** A cloth over a bar: `blow` is how far the wind takes its foot. `tones` are its ground, the same in the folds, in the light, and the pattern. */
function cloth(p, x, y, n, long, blow, phase, pat, [ground, fold, light, mark, dim]) {
  const l = p.layer(), at = (v) => blow * (v / long) ** 1.6 + 2.4 * sin(v / 13 + phase) * (v / long);
  for (let i = 0; i < n; i++) for (let v = 0; v < long + 3 * sin(i / 5 + phase); v++) { const k = sin((i / n) * 9 + v / 24 + phase * 2), on = pat(i, v); l.dot(x + i + at(v), y + v, on ? (k < -0.45 ? dim : mark) : k > 0.72 ? light : k < -0.45 ? fold : ground); }
  l.outline(ink); p.put(l);
  // The bit that is folded over the bar.
  part(p, (k) => k.rect(x - 1, y - 4, n + 2, 7, ground).rect(x - 1, y - 4, n + 2, 1, light).rect(x - 1, y + 2, n + 2, 1, fold), ink);
}
const pole = (p, x, y0, y1) => { part(p, (l) => l.rect(x, y0, 4, y1 - y0, wood[4]).rect(x, y0, 1, y1 - y0, wood[6]).rect(x + 3, y0, 1, y1 - y0, wood[2]), ink); for (let y = y0 + 9; y < y1; y += 14) p.rect(x, y, 4, 1, wood[2]); };
const bar = (p, x0, x1, y) => part(p, (l) => l.rect(x0, y, x1 - x0, 3, wood[4]).rect(x0, y, x1 - x0, 1, wood[6]), ink);

export default (w, h) => {
  const p = new Pic(w, h, bands([c2, c3, '#6068a0', '#8188bb', '#abadd3', '#d2c5d8', rose], (x, y) => y / 64, { soft: 0.6 }));
  // Thin clouds, a small moon, birds going home.
  for (const [x, y, n] of [[108, 17, 40], [118, 20, 50], [150, 33, 34], [96, 36, 30], [128, 48, 44]]) p.oval(x + n / 2, y, n / 2, 1.3, y < 25 ? '#6068a0' : y < 40 ? '#abadd3' : white);
  p.oval(134, 26, 7, 7, white).oval(137, 24, 6, 6, '#8188bb');
  hills(p, 58, 9, 34, '#8f91bd', 5); hills(p, 66, 7, 24, '#7175a8', 3);
  // Far racks at the end of the field, and a house with its lamp lit.
  p.rect(0, 74, w, 50, bands(earth, (x, y) => (y - 74) / 40, { soft: 0.6 }));
  for (const [x, n] of [[108, 4], [134, 3]]) { p.rect(x - 2, 58, n * 6 + 3, 1, c1); for (let i = 0; i <= n; i += n) p.rect(x - 2 + i * 6, 57, 1, 19, c1); for (let i = 0; i < n; i++) p.rect(x + i * 6, 59, 4, 11 + (i % 2) * 2, [c2, c1, c4, c2][i]).rect(x + i * 6, 62 + (i % 2) * 3, 4, 1, c5); }
  p.rect(158, 62, 20, 14, c2).poly([[153, 63], [160, 53], [177, 53], [183, 63]], navy).rect(162, 66, 4, 5, warm).rect(170, 66, 4, 10, navy).rect(171, 67, 2, 3, warm).rect(174, 48, 3, 6, navy);
  for (let i = 0; i < 40; i++) { const x = floor(hash(i, 1, 7, 7) * w), y = 80 + floor(hash(i, 2, 7, 7) * 33); p.dots([[x, y], [x + 1, y - 2], [x + 1, y - 1], [x + 3, y - 1], [x + 3, y]], i % 3 ? earth[3] : '#8480ac'); }

  // The cloths. The shadows go first, then the poles, then the bars with everything on them.
  p.oval(60, 99, 58, 5, earth[3]).oval(224, 100, 46, 5, earth[3]);
  const deep = [c1, navy, c2, c5, c4], blue = [c3, c2, c4, white, c5], pale = [white, c5, '#ffffff', c3, c2], mid = [c2, c1, c3, c5, c4];
  pole(p, 1, 2, 104); pole(p, 105, 2, 100); bar(p, -4, 116, 9);
  cloth(p, 8, 11, 20, 74, 7, 0.4, bars, blue);
  cloth(p, 32, 11, 25, 82, 8, 1.3, hooks, deep);
  cloth(p, 61, 11, 21, 72, 9, 2.2, knots, pale);
  cloth(p, 85, 11, 17, 78, 10, 3.1, plain, [c3, c2, c4, c1, navy]);
  pole(p, 176, 8, 102); bar(p, 170, 266, 14);
  cloth(p, 183, 16, 22, 72, 8, 1.8, waves, mid);
  cloth(p, 209, 16, 25, 78, 8, 0.2, suns, deep);
  cloth(p, 238, 16, 20, 70, 9, 2.7, hooks, blue);

  // Two vats, and the dyer between them with a cloth that is not done yet.
  const vat = (x, y, r) => { p.oval(x + 2, y + 16, r + 3, 3, earth[3]); part(p, (l) => { l.blob([[x - r, y], [x + r, y], [x + r - 1, y + 9], [x + r - 5, y + 17], [x - r + 5, y + 17], [x - r + 1, y + 9]], (u, v) => (u > x + r * 0.5 ? clay[2] : u < x - r * 0.6 ? clay[5] : clay[4])).rect(x - r, y + 6, r * 2 + 1, 2, clay[2]); }, ink); part(p, (l) => l.oval(x, y, r, 4, clay[5]).oval(x, y + 0.5, r - 2, 2.6, ink).oval(x - 1, y + 1, r - 4, 1.4, c3), ink); };
  vat(126, 94, 17);
  part(p, (l) => l.blob([[144, 80], [152, 78], [158, 82], [159, 94], [161, 108], [142, 108], [143, 94]], (x) => (x > 155 ? c1 : x < 146 ? c4 : c3)).rect(143, 91, 17, 11, (x, y) => (y < 93 ? c5 : white)).rect(144, 108, 6, 3, wood[2]).rect(153, 108, 6, 3, wood[2]), ink);
  part(p, (l) => l.rect(148, 72, 6, 7, skin).oval(150, 67, 6, 7, skin).blob([[144, 64], [145, 59], [151, 57], [157, 61], [157, 68], [153, 70], [152, 64]], white).line([[156, 65], [160, 69]], white, 2), ink);
  p.rect(146, 67, 1, 2, ink).rect(145, 71, 3, 1, clay[2]).line([[145, 62], [152, 61]], c5);
  // White at the top, blue as far as it has been in.
  const wet = part(p, (l) => l.blob([[113, 65], [120, 68], [129, 68], [137, 66], [138, 75], [135, 84], [137, 94], [116, 94], [118, 84], [112, 75]], (x, y) => { const v = y - Math.round(1.5 * sin(x / 2.2)); return v > 86 ? c1 : v > 82 ? c2 : v > 79 ? c4 : v > 77 ? c5 : white; }), ink);
  for (const [x, y, n] of [[119, 67, 22], [125, 68, 25], [131, 67, 22]]) p.each((c, u, v) => (u === x + (v > 80 ? 0 : 1) && v > y && v < y + n && wet.has(u, v) ? { [white]: c5, [c5]: c4, [c4]: c2, [c2]: c1, [c1]: navy }[c] ?? c : c));
  part(p, (l) => l.line([[154, 84], [146, 82], [141, 75]], c4, [7, 5]).line([[142, 77], [138, 68]], '#5b6bb8', 4), ink);
  for (const [x, y] of [[111, 80], [141, 86], [112, 87]]) p.rect(x, y, 1, 2, c5);

  // Folded cloths on a low bench, tied with string, and a lantern.
  part(p, (l) => l.rect(196, 105, 50, 3, wood[4]).rect(196, 105, 50, 1, wood[6]).rect(200, 108, 4, 6, wood[2]).rect(238, 108, 4, 6, wood[2]), ink);
  for (const [x, y, n, c, d] of [[199, 100, 22, c3, c4], [200, 95, 20, white, '#ffffff'], [201, 90, 18, c1, c2], [224, 100, 19, c4, c5], [225, 95, 17, c2, c3]]) { part(p, (l) => l.rect(x, y, n, 5, c).rect(x, y, n, 1, d).rect(x + n - 3, y + 1, 3, 4, c === white ? c5 : navy), ink); p.rect(x + round(n / 2), y, 1, 5, rose); }
  part(p, (l) => l.rect(228, 82, 11, 11, warm).rect(228, 82, 2, 11, '#fff0cc').rect(237, 82, 2, 11, '#d99a5e').rect(230, 80, 7, 2, wood[3]).rect(230, 93, 7, 1, wood[3]).ring(233, 79, 3, 3, wood[2]), ink);
  p.rect(233, 86, 1, 4, '#fff8e6');

  // A basket of leaves, and the goose. Nobody saw it happen.
  part(p, (l) => { for (let i = 0; i < 15; i++) l.oval(14 + i * 2.6, 97 - 4 * sin((i / 14) * PI) - (i % 3) * 2, 4, 2, ['#5f8a86', '#7ba69a', '#46706f'][i % 3], (i % 5) * 0.5 - 1); }, ink);
  part(p, (l) => l.poly([[10, 98], [54, 98], [49, 112], [15, 112]], (x, y) => ((floor(x / 4) + floor(y / 3)) % 2 ? wood[5] : x > 42 ? wood[2] : wood[4])).rect(8, 96, 48, 3, wood[5]).rect(8, 96, 48, 1, wood[6]), ink);
  p.oval(86, 111, 15, 2, earth[3]);
  part(p, (l) => l.rect(83, 107, 2, 5, clay[4]).rect(90, 107, 2, 5, clay[4]).rect(80, 111, 5, 1, clay[4]).rect(87, 111, 5, 1, clay[4]), ink);
  part(p, (l) => l.blob([[72, 99], [78, 94], [88, 94], [98, 97], [104, 92], [102, 101], [95, 108], [82, 109], [74, 106]], white).curve([[76, 100], [73, 92], [75, 84], [74, 80]], white, [7, 5, 4]).oval(73, 79, 4, 3.4, white).poly([[70, 77], [64, 80], [70, 82]], clay[5]).each((c, x, y) => (y > 98 + (x % 4 < 2 ? 1 : 0) + round(sin(x / 4)) ? (y > 104 ? c3 : c4) : c)), ink);
  p.dot(72, 78, ink).dot(72, 79, ink).curve([[82, 99], [89, 102], [98, 100]], c2).curve([[84, 102], [90, 105], [96, 104]], c2);
  return p;
};
