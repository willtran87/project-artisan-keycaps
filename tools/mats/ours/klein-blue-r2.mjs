// Our own: the table of somebody who paints pots, with one heap of very blue pigment and a cat that found it.
import { Pic, bands, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'Blue painted pots with irises and hydrangeas, a heap of blue pigment, and a white cat with blue paws.';

const W = '#f6f8fb', W2 = '#e3e7ef', pale = '#c5ccd9', grey = '#a4b0c7', mid = '#7d90b4', slate = '#4c699b', blue = '#2c5596', deep = '#19448b', dark = '#12316a', ink = '#0c1f47', klein = '#2140cf', bright = '#5675ee', sky = '#93a9f2';
const leaf = ['#1f4a63', '#33677c', '#4d8794', '#7fb0b2'], gold = '#f2c84b', wood = ['#6d5a5a', '#a98a72', '#cdb090'];
const { cos, sin, PI, round } = Math;

/** A pot turned on a wheel: `side` is a list of [height above its foot, half its width]. `paint(l)` draws on it, and only stays where the pot is. */
function pot(p, x, foot, side, paint) {
  const line = smooth(side), half = (y) => { const v = foot - y; for (let i = 1; i < line.length; i++) if (line[i][0] >= v) { const [a, b] = [line[i - 1], line[i]]; return b[1] + (a[1] - b[1]) * ((b[0] - v) / Math.max(0.01, b[0] - a[0])); } return line.at(-1)[1]; }, top = side.at(-1)[0];
  const l = p.layer(), on = p.layer();
  for (let y = foot - top; y <= foot; y++) { const r = half(y); for (let i = round(x - r); i <= round(x + r); i++) l.dot(i, y, W2); }
  paint(on); l.put(on, 0, 0, { only: (i, j) => l.has(i, j) });
  // Light from the left, over the painting too.
  l.each((c, i, j) => { const u = (i - x) / Math.max(1, half(j)), step = u < -0.5 && u > -0.8 ? 1 : u > 0.74 ? -2 : u > 0.42 ? -1 : 0, row = c === W2 ? { 1: W, 0: W2, '-1': pale, '-2': grey } : c === deep ? { 1: blue, 0: deep, '-1': deep, '-2': dark } : c === slate ? { 1: mid, 0: slate, '-1': slate, '-2': blue } : null; return row ? row[step] : c; });
  l.outline(ink); p.put(l);
}
/** A twig with leaves on both sides, in one colour, the way it goes on a pot in a few strokes. */
function twig(l, pts, n, c) {
  const path = smooth(pts); let gone = 0; l.line(path, c);
  path.forEach(([x, y], i) => { if (!i) return; const [u, v] = path[i - 1], a = Math.atan2(y - v, x - u); gone += Math.hypot(x - u, y - v); if (gone < n * 0.72 && i < path.length - 1) return; gone = 0; if (i === path.length - 1) l.oval(x + cos(a) * n * 0.4, y + sin(a) * n * 0.4, n * 0.42, n * 0.17, c, a); else for (const s of [-1, 1]) l.oval(x + cos(a + s * 0.85) * n * 0.6, y + sin(a + s * 0.85) * n * 0.6, n * 0.42, n * 0.17, c, a + s * 0.85); });
}

/** An iris: three petals stand up, three hang down, each of those with a gold stripe. */
function iris(p, x, y, k = 1) {
  const m = (s, list) => list.map(([a, b]) => [x + s * a * k, y + b * k]);
  part(p, (l) => l.blob(m(1, [[-4, 0], [-6, -9], [0, -17], [6, -9], [4, 0]]), slate), ink);
  for (const s of [-1, 1]) { part(p, (l) => l.blob(m(s, [[1, 2], [6, -1], [13, 1], [16, 8], [12, 13], [7, 9], [3, 5]]), s < 0 ? klein : deep).line(m(s, [[4, 3], [9, 3], [13, 8]]), s < 0 ? bright : klein), ink); part(p, (l) => l.blob(m(s, [[0, 1], [3, -5], [4, -13], [10, -14], [11, -7], [7, -1]]), s < 0 ? sky : bright).line(m(s, [[3, -2], [7, -7], [8, -12]]), s < 0 ? bright : klein), ink); }
  part(p, (l) => l.blob(m(1, [[-3, 1], [-7, 8], [-5, 15], [0, 18], [5, 15], [7, 8], [3, 1]]), klein).line(m(1, [[-4, 7], [-3, 13]]), bright).line(m(1, [[4, 7], [3, 13]]), deep).line(m(1, [[0, 2], [0, 9]]), gold, 2), ink);
  p.line(m(1, [[-8, 3], [-12, 5]]), gold).line(m(1, [[8, 3], [12, 5]]), gold);
}
/** A head of hydrangea: a ball of small flowers with four petals each. */
function mop(p, x, y, r) {
  part(p, (l) => {
    l.oval(x, y, r * 0.86, r * 0.74, deep);
    for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) {
      const u = round(x + i * 6 + (j & 1) * 3), v = round(y + j * 5), d = Math.hypot(u - x, (v - y) * 1.12) / r; if (d > 0.9) continue;
      const t = (u - x + (v - y) * 1.6) / r, [a, b] = t < -0.9 ? [W2, sky] : t < 0.1 ? [sky, bright] : t < 1 ? [bright, klein] : [klein, blue];
      l.stamp(u - 2, v - 2, `\n.aa..\n.aabb\naacbb\naabb.\n..bb.`, { a, b, c: t < 0.1 ? gold : dark });
    }
  }, ink);
}
/** A broad toothed leaf. */
function broad(p, x, y, n, a) {
  const at = (u, v) => [x + cos(a) * u - sin(a) * v, y + sin(a) * u + cos(a) * v], rim = (s) => [0.12, 0.3, 0.32, 0.52, 0.54, 0.72, 0.74, 0.9].map((u, i) => at(n * u, s * n * (0.34 * sin(PI * u ** 0.8) + (i % 2 ? 0.05 : -0.01))));
  part(p, (l) => l.poly([at(0, 0), ...rim(-1), at(n, 0), ...rim(1).reverse()], (i, j) => ((j - y) * cos(a) - (i - x) * sin(a) > 0 ? leaf[1] : leaf[2])), ink);
  p.line([at(0, 0), at(n * 0.9, 0)], leaf[3]); for (const u of [0.3, 0.52]) for (const s of [-1, 1]) p.line([at(n * u, 0), at(n * (u + 0.16), s * n * 0.22)], s < 0 ? leaf[3] : leaf[2]);
}

export default (w, h) => {
  // A limewashed wall, with the light from a window on it.
  const p = new Pic(w, h, bands([pale, pale, '#d3d9e4'], (x, y) => y / 86, { soft: 0.6 }));
  p.poly([[78, 0], [196, 0], [226, 82], [108, 82]], W2); for (const [a, b] of [[[136, 0], [166, 82]], [[86, 26], [206, 26]], [[96, 54], [216, 54]]]) p.line([a, b], pale, 3);

  // Three plates on the wall.
  const plate = (x, y, r, draw) => { p.oval(x + 2, y + 3, r, r, grey); part(p, (l) => { l.oval(x, y, r, r, W2).ring(x, y, r - 2, r - 2, slate).oval(x - 1, y - 1, r - 5, r - 5, W); draw(l); }, ink); };
  plate(104, 27, 15, (l) => { for (let i = 0; i < 8; i++) { const a = (i * PI) / 4; l.line([[104 + cos(a) * 3, 27 + sin(a) * 3], [104 + cos(a) * 7, 27 + sin(a) * 7], [104 + cos(a) * 10, 27 + sin(a) * 10]], i % 2 ? slate : deep, [1.6, 3.4, 1]); } l.oval(104, 27, 1.6, 1.6, gold); });
  plate(142, 32, 19, (l) => l.blob([[131, 34], [137, 30], [146, 32], [153, 28], [151, 35], [143, 38]], deep).poly([[140, 32], [133, 20], [147, 31]], blue).poly([[143, 34], [145, 45], [150, 33]], slate).line([[151, 30], [157, 24]], deep).line([[151, 32], [159, 29]], deep).line([[131, 34], [128, 34]], ink).dot(134, 33, W).rect(133, 35, 3, 1, bright));
  plate(180, 26, 14, (l) => twig(l, [[180, 36], [179, 28], [181, 19]], 6, deep));

  // The table: a cloth with a border of small leaves.
  p.rect(0, 82, w, 22, W2).rect(0, 82, w, 1, mid).rect(0, 83, w, 1, W).rect(0, 103, w, 1, W).rect(0, 104, w, 11, pale).rect(0, 104, w, 1, grey);
  for (let x = 4; x < w; x += 12) p.line([[x, 111], [x + 4, 108]], slate, 2).line([[x + 6, 108], [x + 10, 111]], slate, 2).rect(x + 5, 109, 1, 4, slate);
  p.rect(0, 106, w, 1, slate).rect(0, 114, w, 1, slate);

  // Left: irises in a tall pot.
  for (const [a, b, c] of [[[30, 48], [14, 26], [6, 12]], [[36, 48], [46, 20], [54, 8]], [[28, 48], [22, 22], [24, 4]], [[40, 50], [58, 34], [66, 30]]]) part(p, (l) => l.line(smooth([a, b, c]), leaf[2], [6, 5, 1]), ink);
  for (const [a, b, c] of [[[32, 48], [20, 34], [17, 26]], [[35, 48], [36, 36], [38, 28]], [[38, 48], [52, 42], [58, 38]]]) part(p, (l) => l.line(smooth([a, b, c]), leaf[1], 3), ink);
  iris(p, 58, 32, 0.9); iris(p, 15, 24, 1); iris(p, 38, 20, 1);
  p.oval(40, 98, 28, 3, pale);
  pot(p, 35, 98, [[0, 12], [3, 12], [18, 20], [34, 19], [44, 10], [52, 9], [56, 13]], (l) => { l.rect(0, 40, 80, 5, deep).rect(0, 52, 80, 1, deep).rect(0, 54, 80, 1, slate).rect(0, 93, 80, 6, deep).rect(0, 90, 80, 1, slate); twig(l, [[34, 89], [32, 76], [34, 63]], 10, deep); twig(l, [[36, 89], [44, 80], [48, 68]], 8, slate); twig(l, [[32, 89], [24, 80], [21, 70]], 8, slate); });

  // Right: hydrangeas in a round one.
  for (const [x, y, n, a] of [[214, 50, 26, -2.5], [230, 50, 28, -0.5], [206, 56, 24, 2.8], [240, 56, 24, 0.3], [222, 44, 30, -1.6]]) broad(p, x, y, n, a);
  mop(p, 243, 28, 17); mop(p, 203, 32, 16); mop(p, 223, 42, 18);
  p.oval(228, 98, 34, 3, pale);
  pot(p, 223, 98, [[0, 14], [3, 15], [12, 25], [24, 28], [36, 20], [40, 14], [43, 16]], (l) => { l.rect(180, 55, 90, 4, deep).rect(180, 63, 90, 1, slate).rect(180, 92, 90, 8, deep).rect(180, 89, 90, 1, slate); for (let i = 0; i < 6; i++) { const x = 196 + i * 11, y = 76; for (let k = 0; k < 6; k++) l.oval(x + cos((k * PI) / 3) * 3, y + sin((k * PI) / 3) * 3.4, 1.4, 1.6, i % 2 ? slate : deep); l.dot(x, y, deep).line([[x + 5, 84], [x + 6, 68]], slate); } });

  // Between them: grape hyacinths in a cup, brushes in a jar.
  for (const [x, y] of [[74, 62], [81, 56], [88, 63]]) { p.line([[81 + (x - 81) * 0.4, 84], [x, y + 8]], leaf[1], 2); part(p, (l) => { for (let j = 0; j < 6; j++) for (let i = 0; i < 3 - (j < 1 ? 2 : j < 2 ? 1 : 0); i++) l.oval(x - (j < 1 ? 0 : j < 2 ? 1 : 2.4) + i * 2.4, y + j * 2.2, 1, 1, (i + j) % 3 === 0 ? sky : i === 2 ? deep : klein); }, ink); }
  p.curve([[78, 84], [68, 74], [62, 78]], leaf[2], 2).curve([[84, 84], [94, 72], [99, 76]], leaf[2], 2);
  pot(p, 81, 99, [[0, 7], [2, 7], [8, 11], [17, 11]], (l) => { l.rect(60, 83, 40, 2, deep); for (let x = 70; x < 94; x += 6) l.line([[x, 95], [x + 3, 89], [x + 6, 95]], slate); });
  for (const [x, y, c, t] of [[186, 58, wood[2], klein], [178, 62, wood[1], slate], [170, 60, wood[2], deep]]) { p.line([[178 + (x - 178) * 0.4, 86], [x, y]], ink, 3).line([[178 + (x - 178) * 0.4, 86], [x, y]], c); part(p, (l) => l.line([[x, y], [x + (x - 178) * 0.15, y - 6]], t, [3, 1]).rect(x - 1, y, 3, 2, grey), ink); }
  pot(p, 178, 99, [[0, 8], [14, 9], [17, 9]], (l) => l.rect(160, 84, 40, 2, slate).rect(160, 96, 40, 1, slate).rect(160, 87, 40, 1, deep));

  // The heap of pigment on its paper, a knife in it, and what came of that.
  part(p, (l) => l.poly([[98, 90], [136, 88], [142, 100], [102, 102]], W).line([[102, 102], [142, 100]], grey), slate);
  part(p, (l) => l.poly([[103, 98], [107, 92], [113, 86], [119, 82], [124, 86], [130, 92], [137, 98], [120, 100]], (x, y) => (x + (y - 82) * 0.4 < 118 ? bright : x < 126 ? klein : deep)), ink);
  p.dots([[100, 96], [101, 99], [139, 97], [138, 94], [107, 100]], klein).line([[122, 90], [138, 78]], ink, 4).line([[122, 90], [130, 84]], pale, 2).line([[131, 83], [138, 78]], wood[1], 2);
  for (const [x, y] of [[145, 101], [141, 95]]) p.rect(x, y, 2, 2, klein).dot(x - 1, y - 1, klein).dot(x + 1, y - 2, klein).dot(x + 3, y - 1, klein);
  part(p, (l) => l.line(smooth([[162, 97], [170, 98], [172, 92], [168, 88]]), W2, 4), ink);
  part(p, (l) => l.blob([[148, 98], [149, 84], [153, 76], [160, 77], [165, 88], [165, 98]], W).line([[163, 86], [164, 97]], pale, 2), ink);
  part(p, (l) => l.blob([[146, 66], [150, 63], [156, 62], [161, 64], [163, 70], [160, 76], [154, 78], [148, 76], [145, 71]], W).poly([[146, 67], [146, 58], [152, 63]], W).poly([[157, 63], [163, 58], [163, 67]], W), ink);
  p.line([[148, 61], [149, 63]], sky).line([[161, 61], [160, 63]], sky).rect(149, 69, 2, 2, ink).rect(158, 69, 2, 2, ink).rect(154, 72, 1, 1, slate).rect(153, 73, 3, 1, slate).dot(150, 69, W).dot(159, 69, W);
  for (const x of [150, 158]) part(p, (l) => l.rect(x, 90, 5, 9, W).rect(x, 95, 5, 4, klein).rect(x, 95, 2, 2, bright), ink);
  p.rect(147, 74, 3, 2, klein);
  return p;
};
