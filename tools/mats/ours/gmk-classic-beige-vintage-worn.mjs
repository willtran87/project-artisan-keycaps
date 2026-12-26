// Our own: an old beige computer retired to a cherry orchard, and let to starlings.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { hills, part } from '../bits.mjs';

export const shows = 'An old beige computer left in a cherry orchard, with a family of starlings living in its screen.';

const { abs, cos, floor, hypot, round, sin } = Math;
const beige = shades('#d8d3c4'), drab = shades('#a8a38f'), grey = shades('#6c695c'), red = shades('#d8262f'), green = shades('#2f9a63'), old = shades('#7f9a78'), ink = '#26281f', bark = shades('#7c6552'), bill = shades('#e2b45a'), rub = '#ebe7da', bird = ['#1b1f24', '#2a3036', '#3d4a4e', '#5c7270'];

/** Two cherries on their stalks, hung from (x, y). */
function pair(p, x, y, r, long = 9, s = 1) {
  part(p, (l) => l.line([[x, y], [x - 3 * s, y + long]], green[2]).line([[x, y], [x + 4 * s, y + long - 2]], green[2]), null);
  for (const [a, b] of [[x - 3 * s - 1, y + long + r], [x + 4 * s + 1, y + long + r - 2]]) part(p, (l) => l.oval(a, b, r, r, red[4]).each((c, i, j) => (hypot(i - a + 1.2, j - b + 1.2) > r + 0.2 ? red[2] : c)).rect(a - r * 0.5 - 1, b - r * 0.5 - 1, 2, 2, red[6]), ink);
}
/** A clump of leaves with light on its top left. */
function clump(p, x, y, r, seed) {
  p.oval(x, y, r, r * 0.75, green[1]).oval(x - 1, y - 2, r - 1.5, r * 0.62, green[2]);
  for (let i = 0; i < r * 1.9; i++) { const a = hash(i, 1, seed, 8) * 6.28, d = Math.sqrt(hash(i, 2, seed, 8)) * r * 0.95, u = x + d * cos(a), v = y - 1 + d * sin(a) * 0.72, c = u + v < x + y - r * 0.35 ? green[5] : u + v < x + y + r * 0.3 ? green[4] : green[3]; p.line([[u - 2, v + 1], [u + 2, v - 1]], c, [1, 2.4, 1]); }
}
/** A starling chick with its mouth open, waiting. */
const chick = (p, x, y, s = 1) => { part(p, (l) => l.oval(x, y + 6, 5, 6, bird[2]).oval(x, y, 4, 4, bird[2]).dots([[x - 2, y + 6], [x + 2, y + 5], [x, y + 9]], bird[3]), bird[0]); part(p, (l) => l.poly([[x - 1, y], [x + 7 * s, y - 6], [x + 4 * s, y]], bill[4]).poly([[x, y + 1], [x + 8 * s, y + 1], [x + 3 * s, y + 3]], bill[3]).poly([[x + 1 * s, y], [x + 6 * s, y - 3], [x + 6 * s, y + 1]], red[3]), bird[0]); p.dot(x - s, y - 2, beige[6]); };

export default (w, h) => {
  // A sky the colour of old plastic, and orchard rows going back to the hills.
  const p = new Pic(w, h, bands([beige[3], beige[4], beige[5], beige[6]], (x, y) => y / 62, { soft: 0.7 }));
  for (const [x, y, n] of [[150, 22, 46], [168, 25, 30], [226, 13, 50], [116, 36, 40]]) p.rect(x - n / 2, y, n, 2, beige[6]);
  hills(p, 50, 8, 52, drab[5], 6); hills(p, 57, 5, 38, drab[4], 2);
  p.rect(0, 62, w, h, bands([old[5], old[4], old[4], old[3]], (x, y) => (y - 62) / 50, { soft: 0.6 }));
  for (const [y, n, r] of [[62, 19, 5], [68, 13, 7], [77, 8, 10]]) for (let i = 0; i < n; i++) { const x = (i + 0.5 + (r % 2) * 0.3) * (w / n); if (x > 135 && r > 9) continue; p.oval(x + 2, y + 1, r, 1.4, old[2]).rect(x, y - r * 0.6, Math.max(1, r / 4), r * 0.7, bark[2]).oval(x, y - r, r, r * 0.72, old[1]).oval(x - 1, y - r - 1, r - 1.6, r * 0.52, old[2]).oval(x - 2, y - r - 2, r * 0.5, r * 0.28, old[4]); for (let k = 0; k < r / 1.6; k++) p.dot(x + (hash(k, i, r, 1) - 0.5) * r * 1.5, y - r + (hash(k, i, r, 2) - 0.5) * r, red[4]); }
  for (let i = 0; i < 80; i++) { const x = floor(hash(i, 1, 4, 4) * w), y = 82 + floor(hash(i, 2, 4, 4) * 31); p.dots([[x, y], [x + 1, y - 2], [x + 1, y - 1], [x + 3, y - 1], [x + 3, y]], i % 3 ? old[2] : old[6]); }

  // The near tree and its ladder.
  p.oval(40, 106, 40, 4, old[2]);
  part(p, (l) => l.poly([[14, 109], [19, 96], [20, 40], [8, 20], [16, 18], [27, 34], [40, 16], [46, 20], [34, 44], [34, 94], [40, 109]], bark[4]).each((c, x, y) => (x > 30 ? bark[2] : x < 22 ? bark[5] : c)), ink);
  for (const y of [50, 61, 74, 88]) p.line([[21, y], [25, y + 1], [29, y]], bark[2]);
  part(p, (l) => { l.line([[44, 110], [57, 24]], beige[4], 3).line([[62, 110], [69, 24]], beige[3], 3); for (let i = 0; i < 8; i++) { const y = 102 - i * 11, t = (110 - y) / 86; l.line([[44 + 13 * t, y], [62 + 7 * t, y]], beige[5], 2); } }, ink);
  for (const [i, [x, y, r]] of [[4, 14, 17], [30, 8, 18], [56, 14, 17], [80, 6, 16], [104, 9, 14], [18, 28, 12], [70, 24, 11], [126, 3, 13], [148, 2, 9]].entries()) clump(p, x, y, r, i + 3);
  for (const [x, y, r, n, s] of [[8, 34, 4, 9, 1], [26, 24, 4, 9, -1], [48, 24, 4, 8, 1], [72, 30, 4, 9, 1], [89, 14, 4, 9, -1], [107, 16, 4, 9, 1], [128, 11, 3.4, 8, -1], [62, 8, 3.4, 7, 1], [14, 10, 3.4, 7, 1]]) pair(p, x, y, r, n, s);

  // A basket somebody filled to the top.
  p.oval(92, 109, 21, 3, old[2]);
  for (const [x, y] of [[86, 84], [97, 83], [91, 79], [80, 89], [102, 88], [87, 89], [95, 89], [91, 85]]) { p.line([[x, y - 4], [x + 2, y - 9]], green[2]); part(p, (l) => l.oval(x, y, 4, 4, red[4]).each((c, i, j) => (hypot(i - x + 1.2, j - y + 1.2) > 4.2 ? red[2] : c)).rect(x - 2, y - 2, 2, 2, red[6]), ink); }
  part(p, (l) => l.poly([[74, 92], [109, 92], [104, 109], [79, 109]], bill[3]).each((c, x, y) => (y < 95 ? bill[5] : (floor(x / 3) + floor(y / 3)) % 2 ? bill[4] : bark[4])), ink);

  // The machine: a case on a crate, with the screen on top of that.
  p.oval(200, 108, 62, 4, old[2]);
  part(p, (l) => { l.poly([[146, 88], [226, 88], [226, 107], [146, 107]], beige[4]).poly([[226, 88], [250, 84], [250, 102], [226, 107]], drab[4]).poly([[146, 88], [168, 83], [250, 83], [226, 88]], beige[6]); l.rect(146, 88, 80, 1, beige[6]).rect(146, 104, 80, 3, drab[4]); l.rect(190, 92, 30, 4, grey[3]).rect(190, 92, 30, 1, grey[1]).rect(202, 91, 6, 4, grey[2]).rect(190, 99, 30, 3, grey[3]).rect(190, 99, 30, 1, grey[1]).rect(153, 93, 6, 6, drab[4]).rect(154, 94, 4, 4, red[4]).rect(154, 94, 4, 1, red[6]); for (let x = 165; x < 184; x += 3) l.rect(x, 92, 1, 10, drab[3]); }, ink);
  part(p, (l) => { l.poly([[156, 34], [160, 31], [220, 31], [224, 34], [224, 81], [220, 84], [160, 84], [156, 81]], beige[4]).poly([[224, 34], [244, 41], [246, 74], [224, 82]], drab[4]).poly([[160, 31], [178, 27], [232, 27], [244, 41], [224, 34], [220, 31]], beige[5]); l.rect(158, 33, 64, 1, beige[6]).rect(157, 34, 2, 46, beige[6]).rect(222, 35, 2, 46, beige[3]).rect(160, 81, 60, 2, drab[4]); for (let k = 0; k < 6; k++) l.line([[229, 46 + k * 4], [241, 48 + k * 3]], drab[2]); }, ink);
  part(p, (l) => l.poly([[164, 41], [168, 38], [212, 38], [216, 41], [216, 73], [212, 76], [168, 76], [164, 73]], bird[1]).each((c, x, y) => (y < 42 ? bird[0] : x + y < 212 && y < 50 ? bird[2] : c)), drab[2]);
  for (const x of [208, 213]) p.rect(x, 78, 3, 2, drab[2]);
  // The family.
  chick(p, 176, 57); chick(p, 190, 54); chick(p, 205, 57, -1);
  part(p, (l) => { l.blob([[164, 70], [172, 66], [190, 68], [208, 65], [216, 70], [216, 76], [164, 76]], bill[2]); for (let i = 0; i < 26; i++) { const x = 163 + i * 2.1, y = 66 + (i * 7) % 9; l.line([[x, y + 2], [x + 6, y + (i % 3) - 1]], i % 3 ? bill[4] : bark[3]); } l.each((c, x, y) => (y > 77 ? null : c)); }, bird[0]);
  // Their mother on the roof, with dinner.
  part(p, (l) => l.line([[196, 23], [195, 28]], bark[3]).line([[202, 23], [202, 28]], bark[3]).poly([[206, 14], [222, 20], [220, 23], [204, 22]], bird[1]).blob([[184, 13], [190, 8], [200, 10], [209, 16], [206, 23], [194, 24], [187, 20]], bird[2]).oval(187, 9, 5, 5, bird[2]).poly([[183, 7], [175, 9], [183, 11]], bill[4]), bird[0]);
  p.poly([[196, 13], [207, 15], [214, 20], [200, 20]], bird[1]).rect(185, 7, 2, 2, beige[6]).dot(185, 8, bird[0]);
  for (const [x, y] of [[191, 14], [194, 18], [190, 19], [197, 22], [188, 15], [201, 17], [205, 19], [198, 11]]) p.dot(x, y, bird[3]).dot(x + 1, y, beige[5]);
  part(p, (l) => l.line([[176, 9], [172, 14]], green[2]).oval(171, 17, 4, 4, red[4]).rect(169, 15, 2, 1, red[6]), ink);

  // The keyboard in the grass, still plugged in.
  p.curve([[146, 100], [138, 97], [132, 102], [136, 107]], grey[1], 2);
  part(p, (l) => { l.poly([[118, 99], [178, 99], [184, 113], [112, 113]], beige[4]).rect(112, 112, 73, 2, drab[3]); for (let j = 0; j < 4; j++) { const n = j === 3 ? 7 : 11, x0 = 120 - j * 1.6, x1 = 177 + j * 1.4, u = (x1 - x0) / n; for (let i = 0; i < n; i++) l.rect(round(x0 + i * u), 100 + j * 3, round(u) - 1, 2, i === 0 && j === 0 ? red[4] : (i === 0 || i === n - 1) ? drab[4] : beige[6]); } }, ink);
  pair(p, 163, 96, 3.4, 5, 1);
  // Ivy that has found the power button, and daisies.
  p.curve([[143, 108], [146, 97], [150, 90], [147, 82], [153, 74], [152, 64]], green[1]);
  for (const [x, y, s] of [[143, 103, -1], [149, 99, 1], [145, 93, -1], [152, 88, 1], [146, 84, -1], [153, 79, 1], [150, 71, -1], [155, 67, 1], [152, 62, -1]]) part(p, (l) => l.poly([[x - 3, y - 2], [x, y - 3], [x + 3, y - 2], [x + s, y + 3]], green[4]).line([[x - 2, y - 2], [x, y - 1]], green[6]), green[1]);
  for (const [x, y] of [[238, 106], [246, 109], [230, 110], [8, 108], [62, 110], [122, 92], [134, 88]]) p.rect(x, y, 1, 5, green[2]).dots([[x - 1, y - 1], [x + 1, y - 1], [x, y - 2], [x, y]], beige[6]).dot(x, y - 1, bill[4]);

  // Thirty years of wear: rubbed corners and edges, and a few long scratches.
  for (const [cx, cy, r] of [[0, 0, 12], [259, 0, 15], [0, 114, 11], [259, 114, 13], [259, 52, 6]]) for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const d = hypot(x - cx, (y - cy) * 1.2) + 2.4 * sin(x / 1.9 + y) + 1.6 * sin(y / 2.3 - x / 4); if (d < r) p.dot(x, y, d < r - 3 ? drab[4] : rub); }
  for (const [x0, y0, x1, y1] of [[106, 40, 134, 27], [110, 41, 126, 34], [232, 60, 257, 72], [70, 78, 82, 64], [2, 72, 14, 66]]) p.line([[x0, y0], [x1, y1]], rub);
  return p;
};
