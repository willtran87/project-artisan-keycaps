// Our own: the balcony itself, just after the sun has gone.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { glints, part } from '../bits.mjs';

export const shows = 'A cat on a balcony railing, coffee for two, and an old harbour town under its castle after sunset.';

const blue = shades('#5c7696'), sky = '#7995ba', rose = '#e56b64', wine = shades('#a44b55'), sun = '#fb9c5a', pale = '#ffc98a', light = '#ffe6ae', ink = '#2b2238', wall = ['#fbd3b0', '#f2ab8c', '#cf7a74'], green = shades('#5f7d62'), rail = shades('#454a68');
const { abs, hypot, round, exp } = Math;

export default (w, h) => {
  const sea = 57, p = new Pic(w, h, bands([blue[4], sky, sky, '#a99bb4', '#d58f98', rose, sun, pale], (x, y) => y / 60 + 0.0011 * (60 - abs(x - 74)), { soft: 0.6 }));
  // Long thin clouds, lit from below.
  for (const [x, y, n] of [[70, 12, 60], [84, 15, 30], [18, 27, 46], [34, 30, 58], [112, 24, 40], [104, 36, 44], [6, 41, 34], [196, 13, 50], [214, 16, 40]]) p.rect(x, y, n, 1, '#a99bb4').rect(x + 4, y + 1, n - 10, 1, y < 20 ? '#d58f98' : sun).rect(x + 9, y - 1, n - 22, 1, blue[4]);
  p.oval(74, 59, 25, 17, (x, y) => (hypot(x - 74, (y - 59) * 1.5) > 21 && (x + y) % 2 ? null : light));
  // The island it went behind.
  for (let x = 20; x < 136; x++) { const y = round(sea - 13 * exp(-(((x - 88) / 17) ** 2)) - 8 * exp(-(((x - 58) / 15) ** 2)) - 3 * exp(-(((x - 114) / 11) ** 2))); p.rect(x, y, 1, sea - y, '#a86d8e'); }
  p.rect(0, sea, w, h, bands([pale, sun, rose, '#a86d8e', blue[4], blue[3], blue[2]], (x, y) => (y - sea) / 42 + 0.0016 * abs(x - 74), { soft: 0.6 }));
  glints(p, sea + 2, 100, [light, blue[3], sun], 6, { n: 90, x0: 0, x1: 150 });
  for (let y = sea + 1; y < 84; y += 2) { const n = 26 - abs(y - 66) * 0.7; p.rect(74 - n / 2 + ((y * 5) % 7) - 3, y, n, 1, light); }

  // Small boats going home.
  for (const [x, y, k] of [[30, 66, 1], [112, 71, 1.4]]) { part(p, (l) => l.poly([[x - 7 * k, y], [x + 8 * k, y - 1], [x + 5 * k, y + 3 * k], [x - 5 * k, y + 3 * k]], blue[2]).rect(x - 3 * k, y - 3 * k, 4 * k, 3 * k, wall[1]).rect(x + 3 * k, y - 8 * k, 1, 8 * k, ink), ink); p.rect(x - 9 * k, y + 4 * k, 18 * k, 1, blue[2]); }

  // The hill with the old town: rock, houses in steps, the castle.
  const hill = (x) => 80 - 47 * exp(-(((x - 182) / 25) ** 2)) - 26 * exp(-(((x - 208) / 24) ** 2)) - 14 * exp(-(((x - 150) / 15) ** 2)) - 44 * exp(-(((x - 272) / 24) ** 2));
  part(p, (l) => { for (let x = 128; x < w; x++) for (let y = round(hill(x)); y < 84; y++) l.dot(x, y, x < 180 && y < hill(x) + 14 ? green[4] : green[3]); }, ink);
  // The aqueduct, two rows of arches between this hill and the next.
  part(p, (l) => { l.rect(212, 45, 48, 38, wine[5]).rect(212, 45, 48, 2, wall[1]).rect(212, 63, 48, 1, wine[3]); }, ink);
  for (const [y, foot] of [[52, 62], [68, 83]]) for (let x = 215; x < w; x += 12) p.rect(x, y, 8, foot - y, blue[3]).rect(x + 1, y - 2, 6, 2, blue[3]).rect(x + 2, y - 3, 4, 1, blue[3]).rect(x, y - 1, 1, foot - y + 1, wine[2]);
  part(p, (l) => { for (let x = 240; x < w; x++) for (let y = round(hill(x)) + 8; y < 84; y++) l.dot(x, y, green[2]); }, ink);
  part(p, (l) => {
    l.rect(166, 27, 34, 14, wine[4]).rect(166, 27, 12, 14, wine[5]).rect(181, 16, 11, 24, wine[4]).rect(181, 16, 4, 24, wall[1]).rect(180, 14, 13, 3, wine[5]);
    for (let x = 180; x < 193; x += 4) l.rect(x, 12, 2, 2, wine[5]); for (let x = 166; x < 200; x += 4) if (x < 179 || x > 192) l.rect(x, 25, 2, 2, x < 179 ? wall[1] : wine[4]);
    l.rect(186, 21, 2, 4, ink).rect(171, 32, 2, 3, light).rect(195, 32, 2, 3, ink);
  }, ink);
  const house = (x, y, a, b, c, on) => part(p, (l) => { l.rect(x, y, a, b, wall[c]).rect(x + a - 3, y, 3, b, wall[c === 2 ? 2 : c + 1]).poly([[x - 1, y], [x + 2, y - 4], [x + a - 2, y - 4], [x + a + 1, y]], wine[3]).rect(x + 2, y - 4, a - 4, 1, wine[5]); for (let i = 2; i < a - 3; i += 5) l.rect(x + i, y + 3, 2, 3, (i + on) % 2 ? light : blue[2]); }, ink);
  for (const [x, y, a, b, c, on] of [[158, 46, 11, 9, 1, 0], [174, 45, 12, 9, 0, 1], [190, 46, 11, 9, 1, 0], [146, 58, 12, 9, 0, 1], [161, 57, 12, 10, 2, 1], [177, 57, 11, 10, 1, 0], [192, 57, 13, 10, 0, 1], [138, 70, 13, 13, 1, 0], [154, 69, 11, 14, 0, 1], [168, 70, 14, 13, 1, 1], [185, 69, 12, 14, 2, 0], [200, 70, 12, 13, 0, 1]]) house(x, y, a, b, c, on);
  for (const [x, y] of [[172, 57], [189, 69], [206, 57], [151, 70]]) part(p, (l) => l.oval(x, y - 7, 1.6, 7, green[2]).rect(x - 1, y - 11, 1, 8, green[4]), ink);
  // The quay, with its lamps in the water.
  p.rect(126, 83, w, 2, wall[0]).rect(126, 85, w, 3, wine[2]); for (const x of [132, 166, 199, 226, 250]) { p.rect(x, 77, 1, 7, ink).rect(x - 1, 75, 3, 2, light); for (let y = 89; y < 98; y += 2) p.rect(x - 2 + (y % 3), y, 4, 1, pale); }

  // The railing, bent iron, and what grows on it.
  for (let x = 7; x < w; x += 13) p.rect(x, 91, 2, 24, rail[1]).ring(x + 7, 103, 4, 5, rail[1]).rect(x + 7, 96, 1, 14, rail[1]);
  part(p, (l) => l.rect(-2, 88, w + 4, 3, rail[3]).rect(-2, 88, w + 4, 1, rail[5]), ink); p.rect(0, 111, w, 2, rail[2]).rect(0, 113, w, 2, ink);
  const bush = (x, y, rx, ry, n, seed) => { part(p, (l) => l.oval(x, y, rx, ry, green[2]).oval(x - rx * 0.4, y - ry * 0.3, rx * 0.6, ry * 0.6, green[3]).oval(x + rx * 0.6, y + ry * 0.4, rx * 0.5, ry * 0.7, green[2]), ink); for (let i = 0; i < n; i++) { const u = x + (hash(i, 1, seed, 9) - 0.5) * rx * 1.9, v = y + (hash(i, 2, seed, 9) - 0.5) * ry * 1.8; p.oval(u, v, 1.6, 1.3, rose).dot(u - 1, v - 1, wall[1]).dot(u + 1, v + 1, wine[3]); } };
  for (const x of [156, 189, 222]) { bush(x, 90, 14, 6, 13, x); part(p, (l) => l.poly([[x - 13, 95], [x + 13, 95], [x + 11, 106], [x - 11, 106]], wine[4]).rect(x - 14, 94, 28, 3, wine[5]).poly([[x + 5, 97], [x + 13, 97], [x + 11, 106], [x + 5, 106]], wine[3]), ink); }
  // The creeper round the corner of the house.
  part(p, (l) => l.rect(-1, -1, 9, 117, wall[0]).rect(6, -1, 2, 117, wall[1]), ink);
  for (const [x, y, rx, ry, n] of [[8, 38, 9, 10, 12], [46, 4, 16, 6, 12], [22, 6, 20, 11, 20], [6, 20, 13, 12, 14]]) bush(x, y, rx, ry, n, x + 3);

  // The cat, who also came for the sun.
  part(p, (l) => l.blob([[101, 88], [100, 78], [104, 69], [112, 67], [119, 72], [122, 82], [121, 88]], ink).blob([[104, 66], [103, 60], [108, 57], [115, 57], [119, 61], [118, 67], [111, 70]], ink).poly([[103, 61], [103, 53], [109, 58]], ink).poly([[113, 58], [119, 53], [119, 62]], ink).curve([[119, 86], [128, 90], [129, 100], [124, 105], [121, 101]], ink, [4, 4, 3, 2]), wine[2]);
  p.curve([[101, 84], [101, 77], [105, 70]], sun).curve([[103, 62], [104, 56]], sun).line([[113, 58], [117, 55]], sun).rect(105, 69, 6, 1, rose);

  // The table: two cups, a glass of water, and a plate that was fuller before.
  part(p, (l) => l.rect(50, 99, 4, 17, rail[3]).oval(52, 97, 34, 5, wall[1]).oval(52, 96, 34, 5, wall[0]), ink);
  const cup = (x, y) => { part(p, (l) => l.oval(x, y + 8, 10, 2, '#fff4e0').oval(x + 3, y + 9, 6, 1, wall[1]), ink); part(p, (l) => l.rect(x + 5, y + 1, 4, 5, '#fff4e0').rect(x + 6, y + 2, 2, 3, ink).poly([[x - 6, y - 1], [x + 6, y - 1], [x + 5, y + 5], [x + 3, y + 8], [x - 3, y + 8], [x - 5, y + 5]], '#fff4e0').rect(x + 2, y + 1, 3, 5, wall[1]).rect(x - 5, y - 1, 10, 1, '#5b3440'), ink); };
  cup(35, 86); cup(70, 87);
  part(p, (l) => l.rect(49, 82, 7, 12, sky).rect(49, 82, 7, 3, light).rect(50, 86, 1, 7, light), ink);
  for (const [x, y] of [[34, 82], [69, 83]]) p.curve([[x, y], [x + 2, y - 3], [x - 1, y - 6], [x + 1, y - 10]], light);
  return p;
};
