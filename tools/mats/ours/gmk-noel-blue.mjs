// Our own: a carousel that runs in the snow, with two horses and a reindeer who got in with them.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { part, pine } from '../bits.mjs';

export const shows = 'A carousel turning in the snow, with a reindeer among the horses, a snowman and a lit fir tree.';

const ink = '#12384c', deep = '#1f5f7d', teal = '#2f86a6', blue = '#4fb0cc', soft = '#86c9d8', ice = '#b8dde4', frost = '#dcf0f3', white = '#fbfefe', gold = shades('#dcae5a'), warm = '#ffe3a0', red = shades('#d0606a'), brown = shades('#a87a5c'), skin = '#eab998';
const { abs, cos, sin, PI, round } = Math;

/** A wooden horse on a pole, going right; (x, y) is the middle of its back. With `horns` it is a reindeer. */
function horse(p, x, y, top, foot, coat, cloth, horns = false) {
  part(p, (l) => l.rect(x - 1, top, 3, foot - top, gold[4]).rect(x - 1, top, 1, foot - top, gold[6]), ink);
  for (let v = top + 3; v < foot; v += 6) p.line([[x - 1, v + 2], [x + 1, v]], gold[2]);
  const a = (pts) => pts.map(([u, v]) => [x + u, y + v]), mane = horns ? white : cloth[3];
  part(p, (l) => l.curve(a([[-10, 1], [-15, 0], [-18, 4], [-17, 10]]), mane, horns ? [4, 2] : [3, 5, 2]).line(a([[-7, 7], [-13, 11], [-18, 10]]), coat[1], [5, 3, 2]).line(a([[7, 7], [15, 7], [14, 12]]), coat[1], [4, 3, 2]), ink);
  const body = part(p, (l) => l.blob(a([[-12, 4], [-9, -1], [-2, 1], [4, 0], [7, -7], [10, -13], [15, -14], [21, -8], [20, -5], [15, -6], [13, 0], [11, 7], [3, 9], [-7, 10]]), coat[2]).line(a([[-8, 7], [-9, 13], [-14, 16]]), coat[2], [6, 3, 2]).line(a([[8, 7], [12, 12], [8, 16]]), coat[2], [5, 3, 2]).poly(a([[9, -13], [10, -18], [13, -13]]), coat[2]), ink);
  body.each((c, u, v) => (c !== coat[2] ? c : v < y + 2 && u < x + 2 ? coat[3] : v > y + 6 ? coat[1] : c)); p.put(body);
  p.line(a([[-15, 16], [-13, 16]]), ink).line(a([[7, 16], [9, 16]]), ink);
  if (horns) { p.put(p.layer().line(a([[11, -14], [9, -20], [5, -24]]), brown[2], 2).line(a([[9, -20], [13, -25]]), brown[2]).line(a([[12, -15], [15, -21], [20, -24]]), brown[2], 2).line(a([[15, -21], [14, -26]]), brown[2])); p.rect(x + 20, y - 8, 2, 2, red[4]).line(a([[9, 1], [12, -4]]), white, 2); } else part(p, (l) => l.curve(a([[9, -14], [6, -9], [4, -3], [2, 0]]), mane, [3, 4, 2]), null);
  p.rect(x + 15, y - 10, 1, 2, ink).line(a([[17, -12], [16, -6]]), cloth[4]).line(a([[15, -6], [5, -2]]), cloth[4]);
  part(p, (l) => l.blob(a([[-6, -1], [-4, -3], [3, -3], [5, 0], [4, 6], [-5, 6]]), cloth[4]).rect(x - 5, y + 5, 10, 1, gold[5]).rect(x - 5, y - 2, 9, 1, cloth[6]), ink);
  for (const u of [-3, 0, 3]) p.dot(x + u, y + 2, gold[6]);
}

export default (w, h) => {
  const p = new Pic(w, h, bands([teal, blue, blue, soft, ice, frost], (x, y) => y / 82, { soft: 0.6 }));
  // The town under snow, far off.
  for (const [x, y, n, k] of [[0, 62, 17, 0], [15, 57, 14, 1], [28, 65, 18, 0], [158, 60, 15, 1], [172, 65, 17, 0], [188, 58, 14, 1], [201, 64, 16, 0], [240, 60, 22, 1]]) { p.rect(x, y, n, 34, k ? '#79bccd' : '#69b0c5').poly([[x - 2, y + 1], [x + n / 2, y - 8], [x + n + 2, y + 1]], white).rect(x + n - 5, y - 8, 3, 6, '#69b0c5').rect(x + n - 6, y - 9, 5, 1, white); for (let v = y + 5; v < 82; v += 8) for (let u = x + 3; u < x + n - 3; u += 5) p.rect(u, v, 2, 3, (u + v) % 3 ? warm : teal); }
  p.rect(181, 42, 8, 40, '#79bccd').poly([[179, 43], [185, 22], [191, 43]], '#5ba6bd').line([[185, 22], [180, 41]], white).rect(184, 48, 3, 4, warm);
  // Snow on the ground.
  p.rect(0, 84, w, 40, bands([white, frost, frost, ice], (x, y) => (y - 84) / 34 + 0.05 * sin(x / 17), { soft: 0.6 }));
  for (const [x, y, n] of [[2, 97, 18], [176, 92, 26], [190, 110, 40], [6, 111, 30]]) p.line([[x, y], [x + n, y]], ice).line([[x + 4, y + 1], [x + n - 6, y + 1]], ice);

  // The carousel. Its light falls on the snow.
  const cx = 98, R = 70;
  p.oval(cx, 104, 84, 9, '#fdf0cd').oval(cx, 104, 77, 7, ice);
  part(p, (l) => l.oval(cx, 101, R + 3, 7, deep).rect(cx - R - 3, 95, 2 * R + 7, 6, deep), ink);
  part(p, (l) => l.oval(cx, 94, R + 3, 7, (x, y) => (y > 98 ? soft : (x + 400) % 14 === 0 ? teal : blue)), ink);
  for (let i = -8; i <= 8; i++) { const a = (i / 9) * (PI / 2), x = round(cx + sin(a) * (R + 1)), y = round(100 + cos(a) * 5); p.dots([[x - 2, y], [x + 2, y], [x, y - 1], [x, y + 1]], ice).dot(x, y, gold[5]); }
  // The drum in the middle, with mirrors in gold frames.
  part(p, (l) => l.rect(cx - 22, 40, 45, 53, (x) => (x > cx + 14 ? deep : x < cx - 15 ? blue : teal)), ink);
  for (const [x, n] of [[cx - 20, 9], [cx - 7, 15], [cx + 12, 9]]) { part(p, (l) => l.rect(x, 48, n, 34, frost).oval(x + n / 2 - 0.5, 48, n / 2 - 0.5, 4, frost), gold[4]); p.poly([[x, 72], [x + n - 1, 58], [x + n - 1, 64], [x, 78]], white).line([[x + 1, 85], [x + n - 2, 85]], gold[5]); }
  // Those on the far side are only shapes.
  for (const [x, y] of [[60, 66], [138, 62]]) { const l = p.layer(); horse(l, x, y, 40, 92, [teal, teal, '#5ba6bd', '#5ba6bd'], shades(teal)); l.each((c) => (c === ink ? teal : c === teal || c === '#5ba6bd' ? '#6db7ca' : '#9bd0dc')); p.put(l); }

  const dark = [soft, ice, white, white], tan = [brown[1], brown[3], brown[4], brown[5]];
  horse(p, 44, 72, 42, 99, dark, shades(teal));
  horse(p, 148, 74, 42, 99, tan, red, true);
  horse(p, 96, 69, 42, 101, dark, red);
  // Somebody small who will not get off.
  part(p, (l) => l.blob([[92, 67], [92, 59], [96, 56], [100, 59], [101, 67]], gold[4]).line([[98, 60], [104, 62]], gold[3], 3).line([[96, 67], [99, 73]], deep, 4), ink);
  part(p, (l) => l.oval(97, 53, 3.4, 3, skin).rect(93, 49, 9, 3, teal).rect(93, 51, 9, 1, white).rect(95, 47, 4, 2, white), ink);
  p.dot(99, 53, ink).dot(99, 55, red[4]);

  // The roof: a striped tent, a band of white curls, and scallops with a light on each.
  const edge = (y) => (y - 6) / 24, half = (y) => (R + 5) * (0.12 * edge(y) + 0.88 * edge(y) ** 1.35);
  part(p, (l) => { for (let y = 6; y <= 30; y++) { const r = half(y); for (let x = round(cx - r); x <= cx + r; x++) { const a = Math.asin(Math.max(-1, Math.min(1, (x - cx) / (r + 0.5)))) / (PI / 13), k = abs(Math.floor(a + 0.5)) % 2; l.dot(x, y, k ? (x > cx + r * 0.55 ? deep : teal) : x > cx + r * 0.55 ? ice : white); } } }, ink);
  part(p, (l) => l.rect(cx - R - 6, 30, 2 * R + 13, 9, (x) => (x > cx + 48 ? deep : x < cx - 40 ? blue : teal)).rect(cx - R - 6, 30, 2 * R + 13, 1, gold[6]).rect(cx - R - 6, 38, 2 * R + 13, 1, gold[4]), ink);
  for (let i = -5; i <= 5; i++) { const x = cx + i * 13; for (const s of [-1, 1]) p.stamp(x + (s > 0 ? 1 : -5), 32, `
    .kk..
    k..k.
    k.k.k
    ..k.k
    kk.k.`, { k: white }, { flip: s < 0 }); p.rect(x, 33, 1, 3, gold[5]).dot(x, 32, warm); }
  part(p, (l) => { for (let i = -7; i <= 7; i++) l.oval(cx + i * 10, 40, 4.6, 5, (x, y) => (y < 40 ? null : i % 2 ? (i > 4 ? ice : white) : i > 4 ? teal : blue)); }, ink);
  for (let i = -7; i <= 7; i++) p.rect(cx + i * 10, 45, 1, 1, ink).rect(cx + i * 10 - 1, 42, 2, 2, warm);
  // Snow that has stayed on the roof, and a star on top.
  p.curve([[54, 25], [66, 22], [77, 17], [87, 11], [94, 5], [101, 5], [106, 9]], white, [2, 3, 3, 3, 3, 2]);
  part(p, (l) => l.rect(cx, 0, 1, 6, gold[3]).poly([[cx + 1, 0], [cx + 13, 2], [cx + 9, 4], [cx + 13, 7], [cx + 1, 6]], red[4]).oval(cx, 6, 2, 2, gold[5]), ink);

  // The tree with its lights.
  p.oval(226, 104, 25, 4, ice);
  pine(p, 225, 104, 80, ['#174a5c', '#1f6473', '#2b7a84', '#3d929a'], { edge: ink, trunk: brown[1] });
  const tree = p.layer(); pine(tree, 225, 104, 80, shades(teal));
  for (const [k, y] of [30, 42, 54, 66, 78, 90].entries()) for (let x = 196; x < 256; x++) { const v = y + round(5 * sin(((x - 225) / (9 + k * 4.4)) * 1.1) + 2); if (tree.has(x, v) && tree.has(x, v + 1)) { if ((x + k) % 6 === 0) p.rect(x, v, 2, 2, [warm, red[5], white, warm][(((x + k) / 6) + k) % 4]); else if ((x + k) % 6 !== 1) p.dot(x, v, deep); } }
  for (let y = 26; y < 104; y++) for (let x = 192; x < 258; x++) if (tree.has(x, y) && !tree.has(x, y - 1) && x < 226 && y > 30) p.dot(x, y, white).dot(x, y + 1, frost); else if (tree.has(x, y) && !tree.has(x, y - 1) && y > 30) p.dot(x, y, ice);
  part(p, (l) => l.poly(Array.from({ length: 10 }, (_, i) => { const a = -PI / 2 + (i / 10) * 2 * PI, r = i % 2 ? 2.6 : 6; return [225.5 + cos(a) * r, 21 + sin(a) * r]; }), gold[5]).dot(224, 19, white), ink);
  for (const [x, y, a, b, c, t] of [[204, 99, 12, 9, red, white], [218, 102, 10, 7, shades(blue), gold[5]], [240, 98, 13, 11, [ink, soft, soft, ice, white, white, white], red[4]]]) part(p, (l) => l.rect(x, y, a, b, c[4]).rect(x, y, a, 1, c[6]).rect(x + a - 2, y + 1, 2, b - 1, c[2]).rect(x + round(a / 2) - 1, y, 2, b, t).line([[x + a / 2 - 3, y - 2], [x + a / 2, y]], t, 2).line([[x + a / 2 + 2, y - 2], [x + a / 2, y]], t, 2), ink);

  // A snowman who is watching, and a lamp.
  part(p, (l) => l.rect(3, 50, 3, 54, deep).rect(3, 50, 1, 54, teal).rect(1, 101, 7, 4, deep), ink);
  part(p, (l) => l.poly([[-1, 38], [9, 38], [7, 50], [1, 50]], warm).rect(0, 39, 2, 10, white).poly([[-2, 38], [4, 33], [10, 38]], deep).rect(0, 33, 8, 2, white), ink);
  p.oval(188, 109, 13, 2, ice);
  part(p, (l) => l.oval(187, 101, 9, 8, (x, y) => (x > 190 + (101 - y) * 0.4 ? ice : white)).oval(187, 88, 6.5, 6, (x) => (x > 190 ? ice : white)).oval(187, 78, 5, 5, (x) => (x > 189 ? ice : white)), ink);
  part(p, (l) => l.rect(182, 82, 11, 3, red[4]).rect(189, 84, 3, 7, red[3]).rect(180, 72, 14, 2, deep).rect(183, 66, 8, 6, deep).rect(183, 70, 8, 1, red[4]), ink);
  p.rect(184, 76, 1, 2, ink).rect(187, 76, 1, 2, ink).line([[185, 79], [180, 80]], '#ee9550').line([[180, 80], [179, 80]], '#ee9550').dot(186, 88, ink).dot(186, 91, ink).dot(186, 99, ink).line([[180, 88], [175, 82]], brown[2], 1).line([[176, 84], [173, 84]], brown[2]).line([[194, 88], [199, 85]], brown[2]);

  // Falling snow, larger near us.
  for (let i = 0; i < 95; i++) { const x = round(hash(i, 1, 9, 4) * w), y = round(hash(i, 2, 9, 4) * 100); if (i % 6 === 0) p.rect(x, y, 2, 2, white); else p.dot(x, y, y > 80 ? white : i % 2 ? white : frost); }
  return p;
};
