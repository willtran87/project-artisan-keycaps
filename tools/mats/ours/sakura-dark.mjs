// Our own: the last train of the evening at a country halt, with the cherry trees out.
import { Pic, bands, hash, shades, smooth } from '../kit.mjs';
import { part, petals, stars } from '../bits.mjs';

export const shows = 'A red one carriage train waits at a country halt at dusk, under cherry trees in full flower.';

const night = '#1b1a2a', dusk = '#514974', red = '#ce2218', lilac = '#8a77bd', ink = '#0f0e1a', warm = '#ffd98a', cream = '#e9dff0', steel = shades('#5a5678'), wood = shades('#5b4668'), coat = shades(red);
const bloom = ['#3b3262', '#5a4c8c', lilac, '#b09cdb', '#dccbf2'], far = ['#2a2547', '#372f5c', '#372f5c', '#463c72', '#5a4c8c'];

/** The station cat, in its cap. */
const CAT = `
..iiiii....
.irrrrri...
iirrrrriii.
iwiiiiiwi..
iwwwwwwwi..
iwiwwwiwi..
iwwwpwwwiii
.iwwwwwiiwi
.iwwwwwwiwi
iwwwwwwwiwi
iwwiwiwwwi.
iiiiiiiiii.`;

/** One round clump of blossom, lit from the top left, with a crumbly edge between its tones. */
function puff(l, x, y, r, tones, seed = 1) {
  const bumps = Math.round(r * 0.8) + 4;
  for (let j = Math.floor(y - r - 1); j <= y + r + 1; j++) for (let i = Math.floor(x - r * 1.25 - 1); i <= x + r * 1.25 + 1; i++) {
    const u = (i - x) / (r * 1.2), v = (j - y) / r, d = Math.hypot(u, v), rim = 0.9 + 0.12 * Math.abs(Math.sin(Math.atan2(v, u) * bumps * 0.5 + seed));
    if (d > rim) continue;
    const cell = hash(Math.floor((i + (j >> 1) % 2) / 2), j >> 1, seed, 3) - 0.5, t = 0.52 - u * 0.3 - v * 0.52 + cell * 0.32 - d * d * 0.12;
    l.dot(i, j, tones[Math.max(0, Math.min(4, Math.floor(t * 5)))]);
  }
}
const crown = (p, list, tones, edge) => part(p, (l) => list.forEach(([x, y, r], i) => puff(l, x, y, r, tones, i + x)), edge);

export default (w, h) => {
  const p = new Pic(w, h, bands([night, '#25233a', '#302c4b', '#3f3960', dusk, '#6b5a86'], (x, y) => (y + 6) / 84, { soft: 0.5 }));
  stars(p, 46, [bloom[3], cream, steel[4]], 6, (x, y) => y < 42);
  // A young moon in the gap.
  p.oval(119, 17, 7, 7, (x, y) => (Math.hypot(x - 122, y - 15) > 6.6 ? '#fff1c4' : null));
  // A line of far trees on the other side of the fields.
  for (let i = 0; i < 24; i++) puff(p, i * 12 - 4, 80 - 5 * hash(i, 2, 4, 1), 7 + 4 * hash(i, 1, 4, 1), far, i);
  p.rect(0, 82, w, h, '#25233a');

  // The trees behind the line: trunks first.
  for (const t of [[[17, 100], [18, 74], [12, 54], [16, 30]], [[17, 72], [30, 54], [44, 36]], [[175, 92], [174, 72], [180, 54], [176, 28]], [[177, 64], [164, 52], [158, 34]], [[179, 56], [192, 46], [204, 30]]]) part(p, (l) => l.line(smooth(t), wood[1], [8, 6, 4]).line(smooth(t.map(([x, y]) => [x - 2, y])), wood[3], [2, 1]), ink);
  p.line(smooth([[17, 98], [18, 74], [13, 56]]), wood[1], 5).line(smooth([[175, 90], [174, 72], [179, 56]]), wood[1], 5).line(smooth([[15, 92], [16, 76], [11, 58]]), wood[3], 2).line(smooth([[173, 92], [172, 74], [177, 58]]), wood[3], 2);
  crown(p, [[70, 20, 13], [46, 16, 16], [8, 12, 17], [84, 27, 11], [24, 26, 19], [58, 33, 14], [2, 36, 14], [40, 40, 12]], bloom, ink);
  crown(p, [[158, 15, 14], [184, 8, 15], [210, 12, 15], [236, 8, 16], [262, 14, 15], [146, 27, 10], [168, 30, 14], [198, 28, 16], [226, 26, 15], [252, 32, 14]], bloom, ink);

  // The ground: ballast, two rails, grass.
  p.rect(0, 93, w, h, '#25233a');
  for (let x = -4; x < w; x += 9) p.poly([[x + 2, 95], [x + 7, 95], [x + 6, 101], [x, 101]], wood[1]).line([[x + 2, 95], [x + 6, 95]], wood[3]);
  for (let i = 0; i < 90; i++) { const x = Math.floor(hash(i, 1, 9, 1) * w), y = 94 + Math.floor(hash(i, 2, 9, 1) * 8); p.dots([[x, y], [x + 1, y]], i % 2 ? '#3f3960' : night); }
  for (const [y, c] of [[94, steel[5]], [99, bloom[3]]]) p.rect(0, y, w, 1, c).rect(0, y + 1, w, 1, ink);

  // The platform on the right, its shelter, and who is in it.
  part(p, (l) => l.rect(164, 84, 100, 9, steel[2]).rect(164, 84, 100, 2, steel[5]).rect(164, 86, 100, 1, '#e8a03b'), ink);
  for (let x = 170; x < w; x += 12) p.rect(x, 88, 1, 5, steel[1]);
  part(p, (l) => l.rect(200, 56, 48, 28, wood[2]).rect(202, 58, 44, 24, '#7a5a6c').rect(202, 58, 44, 3, wood[1]), ink);
  for (let x = 208; x < 246; x += 7) p.rect(x, 61, 1, 21, wood[3]);
    part(p, (l) => l.poly([[192, 56], [201, 46], [247, 46], [256, 56]], (x, y) => ((x - y * 0.4) % 6 < 1 ? wood[1] : y < 49 ? wood[5] : wood[3])).rect(192, 55, 65, 2, wood[4]), ink);
  p.rect(221, 57, 3, 1, ink).rect(220, 58, 5, 3, warm).rect(221, 61, 3, 1, '#fff1c4');
  part(p, (l) => l.rect(204, 76, 40, 2, wood[5]).rect(207, 78, 2, 6, wood[4]).rect(239, 78, 2, 6, wood[4]), ink);
  // Somebody with a case, and the cat that runs the halt.
  part(p, (l) => l.rect(228, 61, 8, 8, '#e8b8a0').rect(227, 60, 10, 3, '#2a2547').rect(227, 60, 2, 7, '#2a2547').rect(227, 70, 10, 8, coat[3]).rect(227, 70, 2, 8, coat[4]).rect(228, 78, 8, 2, '#3a3560').rect(228, 78, 3, 6, '#3a3560').rect(233, 78, 3, 6, '#3a3560'), ink);
  p.dot(231, 65, ink).dot(234, 65, ink).rect(231, 74, 3, 1, '#e8b8a0');
  part(p, (l) => l.rect(241, 76, 9, 7, wood[4]).rect(241, 76, 9, 1, wood[6]).rect(244, 74, 3, 1, ink), ink);
  p.stamp(208, 64, CAT, { i: ink, r: red, w: cream, p: '#e8b8a0' });

  // The carriage.
  part(p, (l) => {
    l.poly([[30, 56], [32, 52], [36, 49], [144, 49], [149, 51], [153, 59], [156, 69], [157, 80], [155, 88], [32, 88], [30, 85]], coat[4]);
    l.each((c, x, y) => (y < 52 ? steel[5] : y < 54 ? steel[3] : y < 68 ? cream : y > 84 ? coat[1] : y > 80 ? coat[2] : y < 70 ? coat[5] : c));
    l.rect(30, 72, 126, 1, '#e8a03b').rect(52, 46, 14, 4, steel[3]).rect(52, 46, 14, 1, steel[5]).rect(92, 46, 20, 4, steel[3]).rect(92, 46, 20, 1, steel[5]);
  }, ink);
  const pane = (x, n) => { p.rect(x, 55, n, 12, ink).rect(x + 1, 56, n - 2, 10, warm).rect(x + 1, 56, n - 2, 2, '#fff1c4').rect(x + 1, 64, n - 2, 2, '#e8a03b'); };
  for (const x of [51, 65, 79, 93, 107]) pane(x, 12);
  for (const x of [37, 124]) { p.rect(x, 54, 10, 31, ink).rect(x + 1, 55, 8, 29, coat[3]).rect(x + 2, 57, 6, 11, warm).rect(x + 2, 57, 6, 2, '#fff1c4').rect(x + 7, 74, 1, 4, cream); }
  p.poly([[139, 55], [148, 55], [152, 67], [139, 67]], ink).poly([[140, 56], [147, 56], [150, 66], [140, 66]], '#6a72a8').line([[142, 57], [145, 65]], cream);
  // Two people inside, one of them asleep on the glass.
  p.oval(70, 62, 2, 2, wood[1]).rect(67, 64, 7, 2, wood[1]).oval(103, 63, 2, 2, wood[1]).rect(98, 65, 6, 1, wood[1]);
  part(p, (l) => l.oval(153, 76, 2, 2, '#fff1c4'), ink);
  // Its wheels.
  p.rect(36, 89, 116, 3, ink);
  for (const x of [46, 60, 126, 140]) part(p, (l) => l.oval(x, 91, 3.6, 3.6, steel[2]).oval(x, 91, 1, 1, steel[5]), ink);
  part(p, (l) => l.rect(74, 88, 36, 5, steel[1]).rect(74, 88, 36, 1, steel[3]).rect(85, 88, 1, 5, ink).rect(97, 88, 1, 5, ink), ink);

  // Its lamp on the track.
  for (const [x, y, n] of [[158, 94, 34], [160, 99, 46]]) p.rect(x, y, n, 1, (u) => (u < x + n * 0.6 || u % 2 ? warm : null));
  for (const [x, y, n] of [[162, 92, 20], [164, 97, 24], [163, 102, 30]]) p.rect(x, y, n, 1, '#e8a03b');
  // The near bank, with a dwarf signal and fallen blossom.
  part(p, (l) => l.blob([[-10, 108], [30, 104], [80, 106], [130, 104], [190, 107], [270, 103], [270, 130], [-10, 130]], '#2f3350'), ink);
  for (let i = 0; i < 70; i++) { const x = Math.floor(hash(i, 3, 9, 1) * w), y = 108 + Math.floor(hash(i, 4, 9, 1) * 7); p.dots([[x, y], [x + 1, y - 2], [x + 1, y - 1], [x + 3, y]], i % 3 ? '#454a70' : steel[4]); }
  // Blossom has been falling all week.
  for (const [x, y, n] of [[6, 109, 26], [44, 112, 18], [84, 109, 30], [150, 111, 22], [196, 109, 34], [236, 113, 20]]) { p.oval(x + n / 2, y, n / 2, 1.6, bloom[1]).oval(x + n / 2 - 2, y - 1, n / 2 - 3, 0.8, bloom[2]); for (let i = 1; i < n; i += 5) p.rect(x + i, y - 1 + (i % 2), 2, 1, bloom[3]); }
  petals(p, 60, [bloom[3], bloom[4], lilac], 3, (x, y) => y > 102 || (y > 40 && x < 28) || (y > 40 && x > 158 && x < 198));
  return p;
};
