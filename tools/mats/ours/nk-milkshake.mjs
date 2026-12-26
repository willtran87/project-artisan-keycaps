// Our own: a milk bar at night, about one second after somebody forgot the lid.
import { Pic, bands, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A mixer without its lid covering a milk bar in pink, blue and green, and a cook looking over the counter.';

const { PI, cos, hypot, round, sin } = Math;
const navy = shades('#1e284c'), slate = shades('#535574'), pink = shades('#b75699'), blue = shades('#6babc2'), lime = shades('#bac896'), ink = '#0e1329', white = '#f8f4f6', cream = shades('#eadfe6'), red = shades('#d8475e'), chrome = shades('#a3adc4'), candy = '#f39bd0', skin = '#e9b48f';

/** A tall glass of milkshake: its foot at y, `tone` what is in it. */
function shake(p, x, y, tone, look = 1, sprinkle = [pink, blue]) {
  p.oval(x + 3, y + 1, 15, 2, navy[1]);
  // The straw goes in first, then the cream and the cherry.
  part(p, (l) => { l.line([[x + look * 3, y - 50], [x + look * 11, y - 82], [x + look * 19, y - 85]], white, 4); l.each((c, i, j) => ((j + 200) % 8 < 3 ? red[4] : c)); }, ink);
  part(p, (l) => { l.oval(x, y - 53, 16, 6, cream[5]).oval(x - 1, y - 59, 12, 5, white).oval(x + 1, y - 64, 8, 4, cream[5]).oval(x, y - 68, 4, 3, white); l.each((c, i, j) => (i > x + 7 - (y - 53 - j) * 0.2 ? cream[3] : c)); for (const [a, b, c, d] of [[-14, -53, 10, -50], [-10, -59, 9, -56], [-6, -64, 6, -62]]) l.curve([[x + a, y + b], [x + (a + c) / 2, y + d + 1], [x + c, y + d]], cream[3]); }, ink);
  part(p, (l) => l.oval(x - 1, y - 74, 5, 5, red[4]).each((c, i, j) => (i > x + 1 || j > y - 71 ? red[2] : c)).rect(x - 3, y - 77, 2, 2, red[6]), ink);
  p.curve([[x - 1, y - 78], [x + 1, y - 83], [x + 5, y - 86]], lime[3]);
  [[-11, -52], [-5, -56], [4, -53], [9, -52], [-2, -61], [5, -58], [1, -66]].forEach(([a, b], i) => p.rect(x + a, y + b, 2, 1, sprinkle[i % 2][4]));
  // The glass: a lip, long flutes, a waist and a foot.
  part(p, (l) => {
    l.poly([[x - 17, y - 50], [x + 17, y - 50], [x + 10, y - 9], [x + 4, y - 6], [x - 4, y - 6], [x - 10, y - 9]], tone[4]).rect(x - 3, y - 7, 7, 4, chrome[4]).oval(x, y - 2, 11, 2, chrome[4]);
    l.each((c, i, j) => { if (c !== tone[4]) return i < x - 3 ? chrome[6] : i > x + 4 ? chrome[2] : c; const t = (i - x) / (17 - (j - y + 50) * 0.17); return t < -0.84 ? white : t < -0.6 ? tone[5] : t < -0.48 ? white : t > 0.78 ? tone[2] : t > 0.45 ? tone[3] : (t > -0.1 && t < 0) || (t > 0.3 && t < 0.38) ? tone[5] : c; });
    l.rect(x - 17, y - 50, 35, 2, chrome[6]).rect(x + 8, y - 50, 10, 2, chrome[4]);
  }, ink);
}
/** Milkshake that has met a wall. */
function splat(p, x, y, r, tone, turn = 0) {
  for (let i = 0; i < 9; i++) { const a = turn + i * PI / 4.5, d = r * (1.1 + 0.5 * ((i * 7) % 4) / 3); p.line([[x, y], [x + d * cos(a), y + d * sin(a) * 0.9]], tone[4], [r * 0.9, 2]).oval(x + d * cos(a), y + d * sin(a) * 0.9, r * 0.17, r * 0.17, tone[4]); }
  p.oval(x, y, r * 0.75, r * 0.7, tone[4]);
  for (const [a, n] of [[-0.45, 1.3], [0.1, 2.1], [0.5, 1.6]]) p.line([[x + a * r, y], [x + a * r, y + n * r]], tone[4], 2).oval(x + a * r, y + n * r, 1.5, 1.5, tone[4]);
  p.oval(x - r * 0.25, y - r * 0.25, r * 0.35, r * 0.25, tone[6]).curve([[x - r * 0.4, y + r * 0.45], [x, y + r * 0.6], [x + r * 0.5, y + r * 0.35]], tone[2]);
}

export default (w, h) => {
  // The wall: navy tiles, darker at the top, and two neon tubes.
  const p = new Pic(w, h, bands([navy[2], navy[3], navy[4], navy[4]], (x, y) => y / 88, { soft: 0.6 }));
  for (let y = 12; y < 90; y += 11) { p.rect(0, y, w, 1, navy[2]); for (let x = (y % 2) * 10; x < w; x += 20) p.rect(x, y - 10, 1, 10, navy[2]); }
  for (const [y, c, d] of [[6, candy, pink[3]], [11, blue[5], blue[2]]]) { p.rect(0, y - 1, w, 4, d).rect(0, y, w, 2, c); for (const x of [18, 100, 164, 240]) p.rect(x, y - 2, 3, 6, slate[2]); }

  // A round window with the town in it.
  part(p, (l) => { l.oval(53, 44, 24, 24, chrome[3]).oval(52, 43, 23, 23, chrome[5]).oval(53, 44, 20, 20, navy[1]); for (const [x, y, n] of [[33, 46, 9], [43, 42, 8], [52, 48, 8], [61, 39, 11]]) for (let j = y; j < 68; j++) for (let i = x; i < x + n; i++) if (hypot(i - 53, j - 44) < 20) l.dot(i, j, (i - x) % 3 && (j - y) % 4 > 1 && (i * 5 + j - (j - y) % 4) % 3 ? (i + j) % 5 ? '#f3d58a' : candy : navy[0]); l.oval(52, 33, 3, 3, lime[6]); }, ink);
  // A shelf of clean glasses.
  part(p, (l) => l.rect(182, 44, 74, 3, chrome[4]).rect(182, 44, 74, 1, chrome[6]).rect(188, 47, 2, 5, chrome[2]).rect(248, 47, 2, 5, chrome[2]), ink);
  for (let i = 0; i < 4; i++) { const x = 188 + i * 11; part(p, (l) => l.poly([[x, 27], [x + 8, 27], [x + 6, 43], [x + 2, 43]], slate[4]).line([[x + 1, 28], [x + 3, 42]], slate[6]).rect(x, 27, 9, 1, chrome[6]), ink); }

  // Where it has landed so far.
  splat(p, 164, 30, 8, blue, 0.6); splat(p, 56, 76, 7, lime, 0.1); splat(p, 248, 24, 8, pink, 0.4); splat(p, 108, 58, 6, lime, 0.9); splat(p, 214, 62, 7, blue, 0.3);

  // The fountain.
  part(p, (l) => {
    l.poly([[121, 52], [124, 30], [119, 14], [128, 20], [131, 4], [136, 18], [144, 9], [141, 26], [145, 52]], pink[4]);
    for (const s of [-1, 1]) for (const [a, b, c, d, e, f] of [[4, 34, 16, 14, 26, 24], [5, 40, 22, 28, 32, 44]]) l.curve([[133 + s * a, b], [133 + s * c, d], [133 + s * e, f]], pink[4], [8, 5, 2]).oval(133 + s * e, f, 2.4, 3, pink[4]);
    l.each((c, x, y) => (x > 139 + sin(y / 3) ? pink[3] : x < 129 + 2 * sin(y / 4) && x > 124 ? pink[6] : (x + round(3 * sin(y / 4))) === 134 ? pink[5] : c));
  }, ink);
  const drops = [[96, 12, pink], [112, 22, blue], [152, 38, lime], [170, 12, pink], [178, 52, lime], [62, 78, blue], [158, 60, pink], [106, 68, pink], [30, 14, pink], [186, 20, blue], [76, 6, lime], [206, 18, lime], [230, 58, pink], [176, 66, blue], [104, 76, lime], [148, 20, blue], [8, 34, pink], [252, 60, lime], [228, 36, lime], [12, 58, blue]];
  for (const [x, y, c] of drops) part(p, (l) => l.oval(x, y, 1.6, 1.6, c[4]).dot(x, y - 3, c[4]).dot(x, y - 2, c[5]).dot(x - 1, y - 1, c[6]), ink);
  // Its lid, leaving.
  part(p, (l) => l.poly([[150, 4], [170, -4], [174, 3], [154, 12]], slate[4]).line([[150, 5], [170, -3]], slate[6]).line([[154, 11], [174, 3]], slate[2], 2), ink);

  // The cook, who has a paper hat and now has a pink one.
  part(p, (l) => l.oval(184, 80, 10, 11, skin).rect(174, 72, 21, 5, red[1]).poly([[173, 72], [176, 60], [193, 60], [196, 72]], white).rect(173, 70, 24, 3, cream[4]).line([[176, 62], [185, 67], [194, 62]], cream[3]), ink);
  part(p, (l) => l.oval(180, 60, 7, 3, pink[4]).rect(175, 60, 3, 8, pink[4]).rect(182, 61, 3, 5, pink[4]).line([[176, 58], [181, 57]], pink[6]), ink);
  for (const x of [180, 189]) p.oval(x, 79, 2.4, 2.4, white).rect(x - 1, 79, 2, 2, ink); p.line([[177, 75], [181, 74]], ink).line([[187, 74], [191, 75]], ink);

  // The counter: a chrome edge, and squares below it.
  p.rect(0, 87, w, 1, ink).rect(0, 88, w, 9, slate[4]).rect(0, 88, w, 1, slate[6]).rect(0, 93, w, 1, slate[3]).rect(0, 97, w, 1, ink).rect(0, 98, w, 4, chrome[5]).rect(0, 98, w, 1, white).rect(0, 101, w, 1, chrome[2]).rect(0, 102, w, 1, ink);
  for (let j = 0; j < 2; j++) for (let x = 0; x < w; x += 6) p.rect(x, 103 + j * 6, 6, 6, (x / 6 + j) % 2 ? cream[4] : navy[2]);
  for (const x of [172, 196]) part(p, (l) => l.rect(x - 3, 86, 6, 5, skin).rect(x - 1, 88, 1, 3, '#c98f6c').rect(x + 1, 88, 1, 3, '#c98f6c'), ink);

  // A puddle finding its way to the edge.
  part(p, (l) => l.blob([[100, 92], [112, 90], [150, 90], [164, 93], [150, 96], [110, 96]], pink[4]).rect(116, 94, 4, 15, pink[4]).rect(150, 94, 3, 11, pink[4]).rect(108, 94, 2, 8, pink[4]).line([[104, 92], [116, 91]], pink[6]), ink);
  // The mixer: a jug with a handle on a chrome base.
  part(p, (l) => l.ring(153, 60, 7, 11, chrome[4], 0, 3), ink);
  part(p, (l) => { l.poly([[115, 44], [151, 44], [145, 74], [121, 74]], pink[4]).each((c, x, y) => { const t = (x - 133) / (18 - (y - 44) * 0.2); return t < -0.82 ? chrome[6] : t > 0.84 ? chrome[3] : t < -0.55 ? pink[5] : t > 0.5 ? pink[3] : hypot((x - 133) / 2, (y - 60) * 1.2) % 5 < 1.3 ? pink[6] : c; }).rect(114, 43, 38, 2, chrome[6]); for (let y = 50; y < 72; y += 5) l.rect(138, y, 4, 1, white); }, ink);
  part(p, (l) => l.poly([[121, 75], [145, 75], [152, 93], [114, 93]], chrome[4]).each((c, x) => (x < 122 ? chrome[6] : x > 143 ? chrome[2] : x > 136 ? chrome[3] : c)).rect(114, 91, 39, 2, chrome[2]).oval(133, 84, 5, 5, slate[2]).oval(133, 84, 4, 4, red[4]).rect(133, 80, 1, 4, white), ink);

  // The ones that came out right.
  shake(p, 24, 98, pink, 1, [blue, lime]); shake(p, 81, 98, blue, -1, [pink, lime]); shake(p, 232, 98, lime, -1, [pink, blue]);
  return p;
};
