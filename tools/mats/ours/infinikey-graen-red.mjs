// Our own: a wet crossing from straight above. Everybody waits for the light, except one.
import { Pic, hash, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A rainy crossing from high above: a crowd of dark umbrellas waits, and a red one has set off.';

const green = shades('#39463f'), grey = shades('#686e67'), red = shades('#8d3239'), ink = '#0a1310', road = '#16211c', wet = '#1e2c26', pale = '#c9cfb8', beam = '#6f7657', lit = '#e9e5c4', moss = shades('#4d6653'), skin = '#c99a7c';
const { PI, cos, sin, round } = Math;

export default (w, h) => {
  const p = new Pic(w, h, road), TOP = 25, FOOT = 90;
  // The road: tar in wide wet strokes, a line down the middle, a manhole, the crossing on the right.
  for (let i = 0; i < 40; i++) p.rect(round(hash(i, 1, 1, 8) * w - 10), TOP + 2 + round(hash(i, 2, 1, 8) * (FOOT - TOP - 4)), 9 + round(hash(i, 3, 1, 8) * 16), 1 + (i % 2), wet);
  for (let x = 4; x < 150; x += 22) p.rect(x, 57, 12, 2, grey[3]);
  part(p, (l) => { l.oval(137, 79, 8, 7, green[3]).oval(137, 79, 6, 5, green[2]); for (let y = 75; y < 85; y += 3) l.rect(133, y, 9, 1, green[4]); }, ink);
  for (let y = TOP + 4; y < FOOT - 3; y += 10) p.rect(162, y, 84, 6, grey[4]).rect(162, y + 5, 84, 1, grey[2]);
  p.rect(152, TOP + 2, 3, 30, grey[4]);

  // Pavements above and below, in slabs, with a kerb.
  const slabs = (y0, y1, k) => { p.rect(0, y0, w, y1 - y0, green[4]); for (let y = y0 + k; y < y1; y += 11) p.rect(0, y, w, 1, green[2]); for (let x = 7; x < w; x += 17) p.rect(x, y0, 1, y1 - y0, green[2]); for (let i = 0; i < 14; i++) p.rect(8 + 17 * round(hash(i, k, 4, 8) * 14), y0 + k + 1 + 11 * (i % 2), 16, 10, (x, y) => (y >= y0 && y < y1 ? green[3] : null)); };
  slabs(0, TOP - 3, 9); slabs(FOOT + 3, h, 11);
  p.rect(0, TOP - 3, w, 3, grey[4]).rect(0, TOP, w, 1, ink).rect(0, FOOT, w, 3, grey[4]).rect(0, FOOT, w, 1, grey[5]).rect(0, FOOT - 1, w, 1, ink);

  // The headlamps of the car, across the wet road and as far as the crossing.
  for (const y of [40, 60]) p.poly([[92, y - 2], [252, y - 22], [252, y + 22], [92, y + 2]], (x, j) => { const a = Math.abs(j - y) / (2 + (x - 92) * 0.123), c = p.get(x, j); return y - j < y - TOP && j < FOOT - 1 && ((a < 0.6 && x < 226) || (a < 1 && (x + j) % 2 && x < 240)) ? (c === grey[4] || c === lit ? lit : c === grey[2] ? grey[5] : beam) : null; });
  // The car, stopped, with its wipers going.
  part(p, (l) => {
    l.blob([[30, 36], [36, 31], [82, 31], [92, 35], [95, 50], [92, 65], [82, 69], [36, 69], [30, 64], [28, 50]], moss[4]);
    l.each((c, x, y) => (y < 34 ? moss[5] : y > 65 ? moss[2] : c)).rect(70, 36, 1, 28, moss[3]).rect(34, 28, 6, 3, moss[2]).rect(68, 28, 4, 3, moss[4]).rect(68, 69, 4, 3, moss[2]);
    l.poly([[63, 35], [72, 38], [72, 62], [63, 65]], '#93a79a').poly([[36, 37], [42, 35], [42, 65], [36, 63]], '#5f7468').rect(44, 34, 17, 3, '#5f7468').rect(44, 63, 17, 3, '#5f7468');
  }, ink);
  p.rect(44, 38, 18, 24, moss[5]).rect(44, 38, 18, 1, moss[6]).rect(44, 61, 18, 1, moss[3]).rect(47, 41, 1, 18, moss[4]).rect(58, 41, 1, 18, moss[4]).line([[72, 48], [64, 40]], ink).line([[72, 60], [64, 52]], ink);
  part(p, (l) => l.rect(90, 38, 4, 5, lit).rect(90, 58, 4, 5, lit), ink); p.rect(28, 37, 2, 6, red[5]).rect(28, 58, 2, 6, red[5]);

  // An umbrella from above: eight cloths between eight ribs, the ones towards the light paler.
  const brolly = (x, y, r, tone, turn = 0, more = 0) => {
    p.oval(x + 2, y + 3, r, r, ink);
    const tip = (i, k = 1) => [x + r * k * cos(turn + (i * PI) / 4), y + r * k * sin(turn + (i * PI) / 4)];
    part(p, (l) => { for (let i = 0; i < 8; i++) { const m = turn + ((i + 0.5) * PI) / 4, t = cos(m + (3 * PI) / 4); l.poly([[x, y], tip(i), [x + r * 0.86 * cos(m), y + r * 0.86 * sin(m)], tip(i + 1)], tone[t > 0.6 ? 5 : t > -0.2 ? 4 : t > -0.75 ? 3 : 2]); } for (let i = 0; i < 8; i++) l.line([[x, y], tip(i)], tone[more ? 1 : 2]); for (let i = 0; i < 8; i++) l.dot(...tip(i, 0.98), tone[6]); }, ink);
    p.rect(round(x) - 1, round(y) - 1, 2, 2, tone[6]).dot(round(x), round(y), ink);
  };
  // Feet and hands that stick out from under. `s` is which way they are walking, down or up.
  const feet = (x, y, r, s = 1) => part(p, (l) => l.rect(x - 4, y + s * (r - 1) - (s > 0 ? 0 : 4), 3, 5, '#26332c').rect(x + 2, y + s * (r - 3) - (s > 0 ? 0 : 4), 3, 5, '#26332c'), ink);
  const dark = [green, grey, moss, [ink, green[1], green[1], green[2], green[3], green[4], green[5]]];

  // Those who wait above, and those who wait below.
  [[4, 9, 13, 0], [31, 13, 12, 1], [53, 3, 12, 3], [78, 11, 13, 2], [104, 5, 12, 1], [140, 12, 13, 3], [163, 5, 12, 1], [186, 12, 13, 2], [211, 6, 13, 0], [235, 12, 12, 1], [257, 4, 12, 3]].forEach(([x, y, r, k], i) => { feet(x, y, r); brolly(x, y, r, dark[k], i * 0.37); });
  [[10, 109, 13, 1], [36, 106, 12, 3], [88, 108, 13, 0], [147, 110, 13, 2], [172, 104, 12, 0], [196, 109, 13, 3], [222, 105, 13, 1], [248, 110, 13, 2]].forEach(([x, y, r, k], i) => { feet(x, y, r, -1); brolly(x, y, r, dark[k], i * 0.41 + 0.2); });
  // One with only a newspaper, and one with a dog that has its own coat.
  part(p, (l) => l.oval(122, 15, 6, 4, green[1]).oval(122, 14, 3, 3, skin), ink); part(p, (l) => l.poly([[114, 7], [129, 5], [131, 14], [116, 16]], pale).line([[122, 6], [124, 15]], grey[3]).line([[117, 10], [120, 9]], grey[3]).line([[118, 13], [121, 12]], grey[3]).line([[125, 8], [128, 8]], grey[3]).line([[126, 11], [129, 11]], grey[3]), ink);
  p.curve([[70, 101], [80, 99], [86, 103]], pale);
  part(p, (l) => l.oval(63, 101, 7, 4, red[4]).oval(71, 100, 3, 3, '#9a7a58').rect(69, 96, 2, 2, '#6e543c').rect(69, 103, 2, 2, '#6e543c').rect(73, 99, 2, 2, '#6e543c').line([[56, 101], [52, 98]], '#9a7a58', 2).rect(59, 101, 8, 1, red[5]), ink);
  // A cyclist in a cape, going the other way.
  part(p, (l) => l.rect(104, 76, 13, 3, '#26332c').rect(77, 76, 13, 3, '#26332c').rect(113, 76, 3, 3, red[5]), ink);
  part(p, (l) => l.poly([[85, 77], [92, 68], [106, 70], [109, 77], [106, 84], [92, 86]], grey[5]).poly([[85, 77], [109, 77], [106, 84], [92, 86]], grey[4]).oval(96, 77, 5, 3, pale).rect(93, 75, 7, 1, green[2]).rect(92, 77, 9, 1, green[2]).rect(93, 79, 7, 1, green[2]).rect(85, 72, 2, 10, grey[2]).rect(82, 69, 2, 16, grey[6]).rect(83, 69, 4, 2, skin).rect(83, 83, 4, 2, skin).rect(80, 76, 3, 3, lit).dots([[93, 70], [97, 71], [101, 71], [104, 72]], grey[6]), ink);

  // The one who did not wait, with a long shadow and red on the wet stripes.
  p.poly([[203, 40], [250, 35], [250, 73], [203, 68]], (x, y) => ([lit, grey[4], grey[5]].includes(p.get(x, y)) ? grey[3] : p.get(x, y) === grey[2] ? null : road));
  for (let i = 0; i < 9; i++) p.rect(214 + (i % 3) * 5, 40 + i * 4, 12 - (i % 4) * 2, 1, red[3]);
  part(p, (l) => l.rect(193, 72, 4, 8, '#26332c').rect(201, 69, 4, 7, '#26332c').rect(185, 65, 6, 8, red[1]), ink);
  brolly(200, 54, 19, [red[0], red[1], red[2], red[3], red[4], red[5], '#f0b9a8'], 0.2, 1);
  for (const [x, y] of [[190, 46], [196, 42], [205, 45], [209, 57], [193, 59], [201, 63], [187, 54]]) p.rect(x, y, 2, 1, '#d98a86');

  // Rain, seen the way it falls: away from us, towards one point far below. And the rings it makes.
  for (let i = 0; i < 80; i++) { const x = hash(i, 5, 1, 8) * w, y = hash(i, 6, 1, 8) * h, dx = x - 130, dy = y - 57, d = Math.hypot(dx, dy); if (d > 26) p.line([[x, y], [x + (dx / d) * (2 + d / 28), y + (dy / d) * (2 + d / 28)]], i % 3 ? grey[5] : pale); }
  for (const [x, y] of [[14, 40], [22, 74], [58, 80], [112, 33], [136, 46], [150, 82], [110, 62], [246, 34], [247, 80], [170, 84], [12, 58]]) p.ring(x, y, 3, 2, grey[4]).dot(x, y, pale);
  return p;
};
