// Our own: the lid comes off the biscuit tin, and a mouse learns what everybody learns.
import { Pic, bands, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A mouse at an open biscuit tin full of spools, buttons and pins, with the hopeful lid leaning behind.';

const { PI, cos, round, sin } = Math;
const blue = shades('#31326b'), butter = shades('#f1ce8a'), white = shades('#f0f1f4'), tan = shades('#af8e73'), ink = '#15163a', red = shades('#c8525c'), sky = shades('#7f9bd6'), grey = shades('#9a92a8'), bake = shades('#d99a55');

/** A spool of thread standing up, `n` dots wide and `high` dots tall. */
function spool(p, x, foot, n, high, c) {
  part(p, (l) => {
    l.rect(x, foot - 3, n, 3, tan[3]).rect(x, foot - 3, n, 1, tan[5]).rect(x, foot - high, n, 3, tan[4]).rect(x, foot - high, n, 1, tan[6]).rect(x + n - 3, foot - high + 1, 3, 2, tan[2]);
    l.rect(x + 1, foot - high + 3, n - 2, high - 6, c[4]);
    for (let y = foot - high + 4; y < foot - 3; y += 2) l.line([[x + 1, y], [x + n - 2, y + 1]], c[3]);
    l.rect(x + 2, foot - high + 3, 2, high - 6, c[5]).rect(x + n - 4, foot - high + 3, 3, high - 6, c[2]);
  }, ink);
}
/** Butter biscuits: a pretzel, a ring, and a round one with a fluted edge. All with sugar on. */
const biscuit = {
  pretzel: (p, x, y) => part(p, (l) => { l.curve([[x - 3, y + 8], [x + 5, y + 2], [x + 11, y - 5], [x + 6, y - 10], [x, y - 5], [x - 6, y - 10], [x - 11, y - 5], [x - 5, y + 2], [x + 3, y + 8]], bake[3], 5).curve([[x - 3, y + 7], [x + 5, y + 1], [x + 10, y - 5], [x + 6, y - 9], [x, y - 5], [x - 6, y - 9], [x - 10, y - 5], [x - 5, y + 1], [x + 3, y + 7]], butter[4], 3); l.dots([[x - 10, y - 6], [x - 6, y - 9], [x + 6, y - 9], [x + 10, y - 4], [x - 1, y - 6], [x + 4, y + 2], [x - 5, y + 1]], white[6]); }, blue[1]),
  ring: (p, x, y) => part(p, (l) => { l.oval(x, y, 9, 8, bake[3]).oval(x, y - 1, 9, 7, butter[4]); for (let i = 0; i < 12; i++) l.dot(x + 6.4 * cos(i * 0.524), y - 1 + 5 * sin(i * 0.524), i % 2 ? white[6] : bake[4]); l.each((c, i, j) => (((i - x) / 3.4) ** 2 + ((j - y) / 2.8) ** 2 < 1 ? blue[4] : c)); }, blue[1]),
  round: (p, x, y) => part(p, (l) => { for (let i = 0; i < 12; i++) l.oval(x + 8 * cos(i * PI / 6), y + 7 * sin(i * PI / 6), 2, 2, bake[4]); l.oval(x, y, 8, 7, butter[4]).ring(x, y, 5, 4, bake[4]).dots([[x - 2, y - 1], [x + 1, y - 2], [x, y + 1], [x + 3, y + 1], [x - 5, y - 4], [x + 5, y - 4]], white[6]); }, blue[1]),
};
/** A button with four holes. */
const button = (p, x, y, r, c) => part(p, (l) => l.oval(x, y, r, r * 0.8, c[4]).ring(x, y, r - 1, r * 0.8 - 1, c[5]).dots([[x - 1, y - 1], [x + 1, y - 1], [x - 1, y + 1], [x + 1, y + 1]], c[1]), ink);
/** A pleated paper cup. */
const paper = (p, x, y, r) => part(p, (l) => l.poly([[x - r, y], [x + r, y], [x + r - 4, y + 9], [x - r + 4, y + 9]], (i) => ((i - x + 60) % 4 < 2 ? white[5] : white[3])).oval(x, y, r, 3, white[6]).oval(x, y, r - 2, 2, white[2]), ink);

export default (w, h) => {
  // Blue wallpaper with a sprig on it, a rail, and the table with a runner.
  const p = new Pic(w, h, bands([blue[2], blue[3], blue[3], blue[4]], (x, y) => y / 80, { soft: 0.5 }));
  for (let j = 0; j < 5; j++) for (let i = 0; i < 13; i++) { const x = 8 + i * 21 + (j % 2) * 10, y = 8 + j * 17; p.dots([[x, y - 2], [x - 2, y], [x + 2, y], [x, y + 2]], blue[5]).dot(x, y, sky[3]).dots([[x, y + 4], [x + 1, y + 5]], blue[5]); }
  p.rect(0, 80, w, h, bands([tan[4], tan[4], tan[3]], (x, y) => (y - 80) / 34, { soft: 0.5 })).rect(0, 79, w, 1, ink).rect(0, 80, w, 1, tan[6]);
  for (const [x, y, n] of [[8, 86, 30], [70, 111, 60], [168, 84, 40], [215, 108, 34], [26, 104, 22]]) p.rect(x, y, n, 1, tan[2]);

  // The lid against the wall, with what it promises.
  p.oval(214, 95, 40, 3, tan[2]);
  part(p, (l) => l.oval(208, 52, 44, 42, butter[2]).oval(207, 51, 43, 41, butter[4]).oval(207, 51, 40, 38, butter[2]).oval(207, 51, 39, 37, blue[4]).oval(207, 51, 35, 33, blue[3]), ink);
  for (let i = 0; i < 36; i++) { const a = i * PI / 18; p.dot(207 + 37 * cos(a), 51 + 35 * sin(a), i % 2 ? white[5] : butter[5]); }
  p.line([[172, 33], [178, 24], [186, 17]], white[6], 2);
  biscuit.pretzel(p, 207, 35); biscuit.ring(p, 187, 51); biscuit.round(p, 227, 52); biscuit.ring(p, 219, 71); biscuit.round(p, 196, 70);

  // What stands in the tin, the far things first.
  const tin = [104, 56];
  p.oval(112, 101, 66, 5, tan[1]);
  part(p, (l) => l.oval(tin[0], tin[1], 62, 13, blue[1]).oval(tin[0], tin[1] + 2, 58, 10, blue[0]), ink);
  part(p, (l) => l.line([[128, 60], [140, 14]], sky[4], 2).oval(140, 13, 2.4, 2.4, sky[6]), ink);
  part(p, (l) => l.line([[136, 60], [151, 20]], sky[4], 2).oval(151, 19, 2.4, 2.4, sky[6]), ink);
  spool(p, 56, 62, 17, 30, sky); spool(p, 76, 60, 18, 36, white); spool(p, 97, 60, 18, 32, red);
  // Scissors, handles up.
  part(p, (l) => l.ring(125, 33, 5, 6, red[4], -0.3, 3).ring(138, 36, 5, 6, red[3], 0.4, 3).line([[128, 40], [133, 62]], grey[5], 3).line([[135, 42], [130, 62]], grey[4], 3), ink);
  // The pincushion.
  part(p, (l) => l.blob([[134, 62], [136, 48], [147, 43], [158, 48], [160, 62], [147, 67]], red[4]).each((c, x) => (x > 153 ? red[2] : x < 140 ? red[5] : c)).curve([[147, 44], [143, 53], [144, 64]], red[2]).curve([[147, 44], [153, 53], [153, 64]], red[2]), ink);
  part(p, (l) => l.poly([[140, 43], [147, 45], [154, 43], [150, 47], [147, 49], [144, 47]], '#6f9a6a'), ink);
  for (const [x, y, c] of [[137, 40, white], [157, 38, butter], [162, 45, sky]]) { p.line([[x, y], [x + (147 - x) * 0.4, y + 9]], white[4]); part(p, (l) => l.rect(x - 1, y - 1, 3, 3, c[4]).dot(x - 1, y - 1, c[6]), ink); }
  spool(p, 63, 68, 20, 24, butter); spool(p, 87, 70, 17, 21, blue); 
  button(p, 112, 62, 7, white); button(p, 122, 64, 6, butter); button(p, 55, 61, 5, red);

  // The front of the tin: gold rim, a band of biscuits in relief, and a shine.
  const front = part(p, (l) => { for (let x = 42; x <= 166; x++) { const d = Math.sqrt(1 - ((x - 104) / 62.5) ** 2), a = round(56 + 13 * d), b = round(88 + 12 * d); for (let y = a; y <= b; y++) l.dot(x, y, y < a + 1 ? butter[6] : y < a + 4 ? butter[4] : y < a + 5 ? butter[2] : y > b - 3 ? butter[3] : x < 50 ? blue[4] : x < 62 ? blue[5] : x > 148 ? blue[2] : blue[4]); } }, ink);
  for (let k = -4; k <= 4; k++) { const x = round(104 + 61 * sin(k * 0.31)), d = cos(k * 0.31), y = round(76 + 12.5 * d); p.oval(x, y, 5.4 * d, 5, butter[3]).oval(x, y, 4.4 * d, 4, butter[5]).oval(x, y, 1.6 * d, 1.4, blue[4]); if (k < 4) { const m = 104 + 61 * sin((k + 0.5) * 0.31); p.dots([[m, y + 1], [m, y - 1]], white[5]); } }
  for (let y = 68; y < 88; y++) if (front.has(54, y)) p.dot(54, y + 4, sky[5]).dot(55, y + 4, sky[5]);
  // A tape measure over the rim.
  part(p, (l) => l.line([[134, 66], [135, 84], [140, 100], [152, 106], [168, 106]], butter[5], 6), ink);
  for (const [x, y] of [[133, 70], [133, 74], [133, 78], [134, 82], [135, 86], [136, 90], [138, 95], [141, 99]]) p.rect(x - 1, y, 3, 1, red[3]);
  for (const x of [148, 152, 156, 160, 164]) p.rect(x, 105, 1, 3, red[3]);

  // Paper cups: one with buttons in it, and one with the last real biscuit.
  p.oval(190, 107, 16, 3, tan[2]); paper(p, 187, 96, 14); button(p, 181, 93, 5, sky); button(p, 192, 94, 5, red); button(p, 187, 90, 5, butter);
  p.oval(236, 104, 18, 3, tan[2]); paper(p, 233, 93, 16); biscuit.ring(p, 233, 87);
  p.dots([[216, 104], [212, 108], [221, 109], [254, 106]], butter[5]);

  // The mouse on a cotton reel, one paw on the rim.
  p.oval(28, 110, 18, 2, tan[2]);
  p.curve([[14, 84], [4, 88], [3, 100], [10, 107], [20, 111]], red[5]);
  spool(p, 13, 109, 26, 22, white);
  part(p, (l) => l.blob([[14, 86], [13, 74], [19, 65], [28, 64], [33, 72], [34, 86]], grey[4]).each((c, x, y) => (x < 19 - (y - 74) * 0.1 ? grey[3] : x > 26 && y > 70 ? grey[6] : c)), ink);
  part(p, (l) => l.oval(16, 85, 4, 2, red[5]).oval(30, 85, 4, 2, red[5]), ink);
  part(p, (l) => l.oval(17, 50, 6, 7, grey[4]).oval(17, 51, 4, 5, red[5]).oval(33, 47, 5, 6, grey[3]), ink);
  part(p, (l) => l.blob([[16, 60], [20, 52], [30, 51], [38, 56], [44, 61], [40, 65], [30, 68], [20, 67]], grey[4]).each((c, x, y) => (y > 63 ? grey[6] : x < 20 ? grey[3] : c)).rect(43, 59, 3, 3, red[4]), ink);
  p.rect(33, 57, 2, 3, ink).dot(33, 57, white[6]).line([[31, 54], [35, 55]], ink).line([[38, 65], [41, 64]], ink).line([[36, 62], [30, 60]], white[5]).line([[36, 63], [30, 64]], white[5]);
  part(p, (l) => l.line([[30, 74], [38, 73], [45, 68]], grey[5], 3).rect(44, 65, 3, 3, red[5]), ink);
  return p;
};
