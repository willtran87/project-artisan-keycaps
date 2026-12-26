// Our own: a flower shop in the rain. Everything is grey except what matters.
import { Pic, bands, hash, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A grey street in the rain, a flower shop with sunflowers, daffodils and tulips, and a yellow umbrella.';

const G = ['#2b2a2f', '#3d3c42', '#515055', '#76747c', '#9c9aa3', '#b9b7bf', '#ceccd2', '#d7d5db', '#ecebee'], Y = ['#8f883f', '#b5a723', '#d9cc1f', '#f0e552', '#fbf7b4'], leaf = ['#474c33', '#666d42', '#8b9558'], ink = '#1f1e23', skin = '#e2c0ab', orange = '#dd9a2a', brown = ['#4a3a2c', '#6d5539', '#93764d'];
const { cos, sin, PI, round } = Math;

/** A sunflower: two rows of pointed petals round a dark plate of seeds. */
function sunflower(p, x, y, r) {
  part(p, (l) => {
    for (const [n, t, len, c] of [[12, 0.26, 1, Y[1]], [12, 0, 0.94, Y[2]]]) for (let i = 0; i < n; i++) { const a = t + (i / n) * 2 * PI, at = (u, v) => [x + cos(a) * u - sin(a) * v, y + sin(a) * u + cos(a) * v]; l.poly([at(r * 0.3, -1.6), at(r * 0.66, -2), at(r * len, 0), at(r * 0.66, 2), at(r * 0.3, 1.6)], c === Y[2] && sin(a) + cos(a) < 0 ? Y[3] : c); }
    l.oval(x, y, r * 0.48, r * 0.48, brown[0]).oval(x, y, r * 0.36, r * 0.36, (u, v) => ((u + v) % 2 ? brown[0] : brown[1])).oval(x - 0.5, y - 0.5, r * 0.14, r * 0.14, brown[2]);
  }, ink);
}
/** A tulip, still half shut. */
function tulip(p, x, y, k, c = 0) {
  const t = c ? [G[5], G[7], G[8]] : [Y[1], Y[2], Y[3]], at = (u, v) => [x + u * k, y + v * k];
  part(p, (l) => l.poly([at(-5, -6), at(-2, -3), at(0, -8), at(2, -3), at(5, -6), at(5, 2), at(3, 5), at(-3, 5), at(-5, 2)], t[1]).poly([at(-5, -6), at(-1.5, -2), at(-1.5, 5), at(-3, 5), at(-5, 2)], t[2]).poly([at(5, -6), at(2, -2), at(2, 5), at(3, 5), at(5, 2)], t[0]), ink);
}
/** A daffodil: six pale petals and a trumpet. */
function daffodil(p, x, y, r) {
  part(p, (l) => { for (let i = 0; i < 6; i++) { const a = -PI / 2 + (i / 6) * 2 * PI; l.oval(x + cos(a) * r * 0.6, y + sin(a) * r * 0.6, r * 0.44, r * 0.3, i === 0 || i > 3 ? Y[4] : Y[3], a); } }, ink);
  part(p, (l) => l.oval(x, y, r * 0.36, r * 0.36, orange), brown[1]); p.dot(x, y, brown[0]).dot(x - 1, y - 1, Y[4]);
}
/** A zinc bucket. */
const bucket = (p, x, y, n, tall, t = [G[3], G[4], G[6]]) => part(p, (l) => l.poly([[x - n, y - tall], [x + n, y - tall], [x + n * 0.78, y], [x - n * 0.78, y]], (u) => (u < x - n * 0.45 ? t[2] : u > x + n * 0.4 ? t[0] : t[1])).rect(x - n, y - tall, n * 2 + 1, 2, t[2]).line([[x - n * 0.9, y - tall * 0.5], [x + n * 0.9, y - tall * 0.5]], t[0]), ink);
const stalk = (p, a, b, wide = 2) => p.line(smooth([a, [(a[0] * 2 + b[0]) / 3 + (b[0] - a[0]) * 0.1, (a[1] + b[1]) / 2], b]), leaf[1], wide);
const blade = (p, pts, c = leaf[1]) => part(p, (l) => l.line(smooth(pts), c, [3, 4, 1]), ink);

export default (w, h) => {
  const p = new Pic(w, h, bands([G[6], G[7], G[7], G[8]], (x, y) => y / 86, { soft: 0.6 }));
  // The street going off to the left: houses, one paler than the next.
  p.rect(26, 26, 40, 66, G[7]).poly([[24, 27], [38, 16], [66, 16], [66, 27]], G[6]).rect(-1, 12, 30, 80, G[6]).poly([[-2, 13], [-2, 2], [16, 2], [31, 13]], G[5]);
  for (const [x, y] of [[4, 22], [16, 22], [4, 40], [16, 40], [4, 58], [16, 58]]) p.rect(x, y, 7, 11, G[4]).rect(x + 1, y + 1, 5, 4, G[5]).rect(x - 1, y + 11, 9, 1, G[8]);
  for (const [x, y] of [[34, 34], [46, 34], [34, 50], [46, 50]]) p.rect(x, y, 6, 9, G[5]).rect(x, y + 9, 6, 1, G[8]);
  p.rect(46, 50, 6, 9, Y[3]).rect(48, 50, 1, 9, G[5]);

  // The pavement, wet.
  p.rect(0, 92, w, h, bands([G[4], G[4], G[3], G[3]], (x, y) => (y - 92) / 24, { soft: 0.6 })).rect(0, 92, w, 1, G[5]);

  // The shop: a dark front, a door, two windows with a light on inside.
  part(p, (l) => l.rect(62, 2, 204, 92, G[2]).rect(62, 2, 204, 11, G[1]).rect(62, 2, 204, 1, G[3]).rect(62, 88, 204, 6, G[1]).rect(62, 13, 3, 80, G[3]), ink);
  part(p, (l) => l.rect(70, 34, 24, 60, G[1]).rect(73, 38, 18, 34, '#efe6c4').rect(73, 74, 18, 15, G[2]).rect(73, 74, 18, 1, G[3]), ink);
  p.line([[75, 64], [87, 42]], G[8]).line([[78, 66], [89, 47]], G[8]).rect(71, 70, 2, 5, Y[2]).rect(77, 47, 9, 6, G[0]).rect(78, 48, 7, 4, Y[3]).line([[78, 47], [81, 43], [85, 47]], G[0]);
  for (const [x, n] of [[102, 92], [202, 54]]) { part(p, (l) => l.rect(x, 34, n, 44, '#efe6c4').rect(x, 34, n, 9, '#ddd2a4'), ink); p.rect(x - 1, 33, n + 2, 1, G[4]).rect(x - 3, 79, n + 6, 3, G[3]).rect(x - 3, 79, n + 6, 1, G[5]); for (let i = 46; i < n; i += 46) p.rect(x + i - 1, 34, 2, 44, G[1]); }
  // Inside: a shelf with vases, a plant on a string, and whoever ties the bunches.
  p.rect(103, 60, 44, 2, brown[2]).rect(203, 58, 52, 2, brown[2]);
  for (const [x, y, c, n] of [[108, 60, G[4], 5], [118, 60, G[2], 4], [128, 60, G[5], 6], [138, 60, G[3], 4], [208, 58, G[3], 5], [220, 58, G[5], 6], [234, 58, G[2], 4], [246, 58, G[4], 5]]) { p.rect(x, y - 9, n, 9, c).rect(x + 1, y - 11, n - 2, 2, c).line([[x + n / 2, y - 12], [x + n / 2 - 2, y - 17]], leaf[2]).line([[x + n / 2, y - 12], [x + n / 2 + 2, y - 18]], leaf[2]).rect(x + n / 2 - 3, y - 19, 3, 3, Y[2]).rect(x + n / 2 + 1, y - 20, 3, 3, Y[3]); }
  part(p, (l) => l.blob([[160, 80], [161, 64], [167, 59], [175, 59], [181, 64], [182, 80]], G[5]).rect(165, 66, 12, 12, G[1]).oval(171, 52, 5, 6, skin).rect(166, 45, 11, 4, brown[0]).rect(175, 47, 3, 8, brown[0]).oval(171, 43, 2.4, 2, brown[0]), brown[0]); p.dot(169, 52, ink).dot(173, 52, ink).rect(170, 55, 3, 1, '#b5705c');

  // The awning, in stripes, with a scalloped edge.
  part(p, (l) => { for (let i = 0; i < 17; i++) { const a = 64 + i * 12, b = 56 + i * 12.6, c = i % 2 ? [G[8], G[6]] : [Y[2], Y[1]]; l.poly([[a, 14], [a + 12, 14], [b + 12.6, 29], [b, 29]], c[0]).rect(round(b), 29, 13, 4, c[1]).rect(round(b) + 1, 33, 11, 1, c[1]).rect(round(b) + 3, 34, 7, 1, c[1]); } }, ink); p.rect(58, 29, 204, 1, G[2]);
  // Its sign is a flower, as it should be.
  for (const x of [84, 160, 236]) { for (let i = 0; i < 8; i++) p.oval(x + cos((i * PI) / 4) * 3, 7.5 + sin((i * PI) / 4) * 3, 1, 1, Y[2]); p.oval(x, 7.5, 1, 1, G[0]); if (x < 236) p.rect(x + 16, 7, 44, 1, Y[1]); }

  // Light and flowers mirrored in the wet stones, broken into strokes.
  for (let i = 0; i < 90; i++) { const x = round(hash(i, 1, 2, 5) * w), y = round(97 + hash(i, 2, 2, 5) * 16), n = 3 + round(hash(i, 3, 2, 5) * 7); p.rect(x, y, n, 1, x > 98 && i % 2 ? (i % 4 === 1 ? Y[1] : Y[0]) : x < 52 && i % 3 === 0 ? Y[0] : i % 2 ? G[5] : G[2]); }

  // Outside: sunflowers in the tall bucket.
  for (const [x, y] of [[104, 58], [120, 52], [134, 62], [113, 72], [127, 74]]) stalk(p, [119, 92], [x, y]);
  blade(p, [[114, 86], [104, 80], [98, 84]], leaf[2]); blade(p, [[124, 86], [135, 82], [141, 86]]);
  bucket(p, 119, 107, 13, 24);
  sunflower(p, 134, 63, 11); sunflower(p, 103, 60, 11); sunflower(p, 119, 53, 12); sunflower(p, 112, 75, 10); sunflower(p, 128, 77, 10);
  // Daffodils in a low one.
  for (const pts of [[[153, 98], [150, 80], [144, 74]], [[158, 98], [160, 78], [158, 66]], [[163, 98], [170, 82], [176, 78]]]) blade(p, pts, leaf[2]);
  for (const [x, y] of [[149, 82], [158, 74], [168, 80], [155, 89], [165, 91]]) stalk(p, [159, 98], [x, y]);
  bucket(p, 159, 109, 11, 14, [brown[0], brown[1], brown[2]]);
  daffodil(p, 158, 72, 7.5); daffodil(p, 148, 81, 7.5); daffodil(p, 169, 80, 7.5); daffodil(p, 159, 87, 7.5);
  // Tulips, yellow and white.
  for (const pts of [[[184, 94], [180, 78], [176, 72]], [[196, 94], [202, 80], [207, 76]]]) blade(p, pts, leaf[2]);
  for (const [x, y] of [[182, 66], [191, 60], [200, 67], [186, 78], [196, 79]]) stalk(p, [191, 94], [x, y]);
  bucket(p, 191, 106, 11, 19);
  tulip(p, 191, 58, 0.95); tulip(p, 181, 66, 0.95, 1); tulip(p, 201, 67, 0.95, 1); tulip(p, 186, 77, 0.95); tulip(p, 196, 79, 0.95);

  // The bicycle that takes them round, with its basket full.
  for (const x of [220, 251]) { part(p, (l) => l.ring(x, 97, 11, 11, G[1], 0, 2), null); for (let i = 0; i < 4; i++) p.line([[x + cos(i * 0.785) * 9, 97 + sin(i * 0.785) * 9], [x - cos(i * 0.785) * 9, 97 - sin(i * 0.785) * 9]], G[4]); p.oval(x, 97, 1.4, 1.4, ink); }
  part(p, (l) => l.line([[251, 97], [237, 97], [228, 80], [249, 78], [237, 97]], Y[2], 2).line([[220, 97], [229, 72]], Y[2], 2).line([[251, 97], [247, 72]], Y[2], 2).line([[232, 72], [226, 70], [223, 73]], G[4], 2).rect(242, 69, 12, 3, brown[1]).line([[237, 97], [241, 103]], G[4], 2).rect(239, 103, 5, 1, G[4]), ink);
  for (const [x, y] of [[212, 62], [219, 56], [226, 61], [216, 67], [223, 68]]) stalk(p, [218, 76], [x, y], 1);
  part(p, (l) => l.poly([[208, 72], [230, 72], [227, 84], [211, 84]], (x, y) => ((x + y) % 4 < 2 ? brown[2] : brown[1])).rect(207, 71, 24, 2, brown[2]), ink);
  for (const [x, y, r] of [[212, 61, 4], [220, 55, 4.4], [227, 62, 4], [216, 67, 4], [224, 68, 3.6]]) part(p, (l) => l.oval(x, y, r, r, Y[2]).oval(x - 1, y - 1, r * 0.55, r * 0.55, Y[3]).dot(x + 1, y + 1, Y[1]).dot(x + 2, y - 1, Y[1]).dot(x - 1, y + 2, Y[1]), ink);

  // Somebody on the way home under the brightest thing in the street.
  p.oval(29, 108, 14, 2, G[2]);
  part(p, (l) => l.rect(22, 92, 5, 13, G[1]).rect(31, 92, 5, 13, G[1]).rect(20, 104, 8, 4, Y[2]).rect(31, 104, 8, 4, Y[2]).rect(22, 100, 5, 5, Y[2]).rect(31, 100, 5, 5, Y[2]), ink);
  part(p, (l) => l.poly([[22, 60], [36, 60], [41, 74], [41, 95], [17, 95], [17, 74]], G[3]).poly([[22, 60], [26, 60], [22, 76], [22, 95], [17, 95], [17, 74]], G[4]).line([[29, 62], [29, 94]], G[1]).rect(33, 80, 6, 1, G[1]).line([[38, 66], [42, 76], [38, 82]], G[3], 5), ink);
  part(p, (l) => l.oval(29, 54, 6, 6.4, skin).blob([[22, 54], [23, 47], [29, 45], [35, 47], [36, 54], [33, 50], [25, 50]], brown[0]).rect(23, 59, 13, 4, G[6]).rect(23, 59, 13, 1, G[8]), ink);
  p.dot(27, 54, ink).dot(32, 54, ink).rect(29, 57, 2, 1, '#b5705c');
  // What was bought: paper, and three tulips.
  for (const [x, y] of [[12, 66], [19, 64]]) stalk(p, [18, 80], [x, y]);
  tulip(p, 11, 64, 0.8); tulip(p, 19, 61, 0.8);
  part(p, (l) => l.poly([[6, 69], [25, 67], [21, 86], [16, 86]], G[8]).poly([[18, 68], [25, 67], [21, 86], [18, 86]], G[6]).rect(15, 78, 7, 2, Y[1]).rect(20, 75, 5, 4, skin), ink);
  part(p, (l) => l.line([[41, 36], [41, 82]], G[4], 2).line(smooth([[41, 80], [41, 86], [46, 86], [46, 82]]), brown[1], 2).rect(39, 73, 5, 5, skin), ink);
  part(p, (l) => l.poly([...smooth([[4, 44], [8, 30], [22, 20], [39, 17], [55, 21], [66, 31], [70, 45]]), [62, 42], [54, 45], [46, 42], [38, 45], [28, 42], [20, 45], [12, 41]], (x, y) => { const u = (x - 38) / 32; return u < -0.55 ? Y[3] : u < -0.05 ? (y < 26 ? Y[3] : Y[2]) : u < 0.5 ? Y[2] : Y[1]; }).rect(38, 14, 2, 4, G[2]), ink);
  p.line(smooth([[37, 18], [24, 28], [20, 43]]), Y[1]).line(smooth([[39, 18], [38, 30], [38, 43]]), Y[1]).line(smooth([[41, 18], [51, 28], [54, 43]]), Y[0]).line([[14, 30], [22, 24]], Y[4], 2);

  // The rain, in front of all of it but under neither roof.
  for (let i = 0; i < 74; i++) { const x = round(hash(i, 5, 2, 5) * (i % 3 ? 62 : w)), y = round(hash(i, 6, 2, 5) * h), dry = (x > 4 && x < 72 && y > 14 && y < 108) || (x > 56 && y > 12 && y < 104); if (dry && !(x < 20 && y > 46 && x < 5)) continue; p.line([[x, y], [x - 1, y + 4]], G[8]); }
  for (const [x, y] of [[8, 98], [50, 101], [62, 97], [86, 103], [78, 112], [146, 112], [206, 113], [236, 112], [46, 112], [4, 111]]) p.rect(x - 2, y, 5, 1, G[8]).dot(x - 3, y - 1, G[8]).dot(x + 3, y - 1, G[8]);
  return p;
};
