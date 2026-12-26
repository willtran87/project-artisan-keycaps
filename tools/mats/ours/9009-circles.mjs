// Our own: a laundrette in beige, muted red and muted green, where everything worth looking at is round.
import { Pic, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'An old beige laundrette with round machine doors, a cat watching one spin, and a dropped sock.';

const paper = '#dfe0db', beige = shades('#cfc7b2'), red = shades('#b76466'), green = shades('#739576'), grey = shades('#9a999a'), ink = '#3b3634', white = '#f3f1e8', wall = '#e6e2d3';

export default (w, h) => {
  // The wall: pale above, tiles below, a green stripe between.
  const p = new Pic(w, h, wall);
  p.rect(0, 0, w, 6, beige[3]).rect(0, 6, w, 1, beige[2]);
  p.rect(0, 26, w, 60, (x, y) => ((y - 26) % 8 === 0 || (x + (Math.floor((y - 26) / 8) % 2) * 6) % 12 === 0 ? beige[4] : paper)).rect(0, 23, w, 3, green[4]).rect(0, 23, w, 1, green[6]);
  // The floor: checks that come towards you.
  for (let y = 88; y < h; y++) for (let x = 0; x < w; x++) { const u = Math.floor((x - 130) / (7 + (y - 88) * 0.34) + 40), v = y < 92 ? 0 : y < 98 ? 1 : y < 106 ? 2 : 3; p.dot(x, y, (u + v) % 2 ? '#c78d88' : '#ebe4d4'); }
  p.rect(0, 87, w, 1, ink);

  /** A washing machine, `x` its left side. The drum gets `wash(l, cx, cy, r)`. */
  const cy = 62, r = 17;
  const machine = (x, wash, lit) => {
    const cx = x + 23;
    part(p, (l) => { l.rect(x, 28, 46, 60, beige[4]).rect(x, 28, 46, 1, white).rect(x, 28, 2, 60, beige[5]).rect(x + 44, 28, 2, 60, beige[3]).rect(x, 84, 46, 4, beige[2]).rect(x + 2, 40, 42, 1, beige[3]); }, ink);
    // Its panel: a slot, a dial and two lamps.
    p.rect(x + 5, 32, 12, 5, beige[2]).rect(x + 6, 33, 10, 1, ink).rect(x + 6, 35, 6, 1, beige[4]);
    part(p, (l) => l.oval(x + 26, 34, 3, 3, white), ink); p.line([[x + 26, 34], [x + 27, 32]], ink);
    p.rect(x + 34, 33, 3, 3, lit ? red[4] : red[2]).rect(x + 39, 33, 3, 3, lit ? green[3] : green[5]);
    part(p, (l) => l.oval(cx, cy, r + 3, r + 3, grey[5]), ink);
    p.each((c, a, b) => { const d = Math.hypot(a - cx, b - cy); return c === grey[5] && d < r + 4 && a + b > cx + cy + 8 ? grey[3] : c; });
    const l = p.layer().oval(cx, cy, r, r, '#5b6a68'); wash(l, cx, cy); l.each((c, a, b) => (Math.hypot(a - cx, b - cy) > r + 0.3 ? '#000000' : c)); for (let i = 0; i < l.px.length; i++) if (l.px[i] === '#000000') l.px[i] = null;
    p.put(l).ring(cx, cy, r, r, ink);
    p.line([[cx - 11, cy - 4], [cx - 8, cy - 9], [cx - 3, cy - 12]], white, 2);
    part(p, (q) => q.rect(cx + r + 1, cy - 4, 3, 8, white), ink);
  };
  /** A wash that goes round: arms of cloth from the middle. */
  const spin = (list, turn) => (l, cx, cy) => { for (let y = cy - r; y <= cy + r; y++) for (let x = cx - r; x <= cx + r; x++) { const d = Math.hypot(x - cx, y - cy), a = Math.atan2(y - cy, x - cx) / (2 * Math.PI) + turn + d * 0.017, k = ((a % 1) + 1) % 1 * list.length; l.dot(x, y, d < 3 ? '#5b6a68' : list[Math.floor(k)]); } };
  /** A wash that stands: water, suds, clothes lying in it. */
  const still = (list) => (l, cx, cy) => { l.rect(cx - r, cy - 1, r * 2 + 1, r + 2, '#8fa9a6'); list.forEach((c, i) => l.oval(cx - 12 + i * 8, cy + 9 - (i % 2) * 5, 7, 6, c)); for (let i = 0; i < 9; i++) l.oval(cx - 16 + i * 4, cy - 2 + (i % 2), 2.6, 2, white); };
  machine(6, spin([red[4], red[2], white, grey[4], red[4], red[5], grey[2], white], 0.1), true);
  machine(56, still([green[4], green[5], white, green[3]]), false);
  machine(158, spin([green[4], white, green[2], grey[5], green[4], red[4], green[5], grey[3]], 0.35), true);
  machine(208, spin([grey[5], white, grey[3], grey[4], white, grey[2], red[4], grey[5]], 0.6), true);

  // Globe lamps, a clock, and a pipe that has been painted many times.
  p.rect(0, 9, w, 2, beige[4]).rect(0, 11, w, 1, beige[2]);
  for (const x of [29, 79, 181, 231]) { p.rect(x, 0, 1, 8, ink); part(p, (l) => l.rect(x - 2, 6, 5, 2, green[3]).oval(x, 14, 6, 6, '#fbf0c8'), ink); p.oval(x - 2, 12, 1.5, 1.5, white).curve([[x + 1, 18], [x + 4, 16], [x + 5, 13]], '#e6cf93'); }
  part(p, (l) => l.oval(130, 16, 11, 11, red[4]).oval(130, 16, 9, 9, white), ink);
  for (let i = 0; i < 12; i++) p.dot(130 + 7.6 * Math.sin((i / 6) * Math.PI), 16 - 7.6 * Math.cos((i / 6) * Math.PI), ink);
  p.line([[130, 16], [130, 11]], ink).line([[130, 16], [134, 18]], ink).dot(130, 16, red[3]);
  // Boxes of powder on top of the machines, and a plant that likes the steam.
  for (const [x, n, m, c] of [[60, 8, 9, red], [70, 7, 7, green], [215, 9, 8, green]]) part(p, (l) => l.rect(x, 27 - m, n, m, c[4]).rect(x, 27 - m, n, 1, c[6]).rect(x + n - 1, 27 - m, 1, m, c[2]).oval(x + n / 2 - 0.5, 28 - m / 2, 1.6, 1.6, white), ink);
  part(p, (l) => l.poly([[12, 20], [22, 20], [20, 28], [14, 28]], red[3]).rect(12, 20, 10, 2, red[5]), ink);
  for (const [a, b, c, d] of [[12, 13, 7, 17], [15, 9, 11, 7], [19, 9, 22, 7], [22, 13, 26, 18], [17, 10, 17, 4]]) p.curve([[17, 20], [a, b], [c, d]], green[2], [2.6, 1.4]);

  // Somebody who has come with one book and read it. The socks were the last two.
  p.oval(130, 102, 24, 3, '#a8706c');
  part(p, (l) => l.rect(110, 58, 3, 42, grey[3]).rect(147, 58, 3, 42, grey[2]).rect(110, 48, 40, 27, green[3]).rect(110, 48, 40, 2, green[5]).rect(108, 80, 44, 5, green[4]).rect(108, 80, 44, 1, green[6]), ink);
  part(p, (l) => l.poly([[117, 72], [143, 72], [145, 84], [115, 84]], grey[2]).rect(117, 82, 9, 10, grey[2]).rect(134, 82, 9, 10, grey[2]).rect(117, 82, 2, 10, grey[4]).rect(134, 82, 2, 10, grey[4]), ink);
  part(p, (l) => l.rect(118, 92, 7, 8, red[4]).rect(118, 94, 7, 1, white).poly([[117, 100], [126, 100], [126, 104], [113, 104]], ink), ink);
  part(p, (l) => l.rect(135, 92, 7, 8, green[4]).rect(135, 94, 7, 1, white).rect(135, 97, 7, 1, white).poly([[134, 100], [143, 100], [147, 104], [134, 104]], ink), ink);
  part(p, (l) => l.rect(114, 54, 32, 22, beige[2]), ink);
  part(p, (l) => l.oval(130, 44, 8, 9, '#e2c3a8').blob([[121, 44], [121, 35], [130, 31], [139, 35], [139, 44], [136, 38], [129, 37], [124, 39]], '#6d4a3d'), ink);
  p.rect(126, 43, 2, 2, ink).rect(133, 43, 2, 2, ink).line([[125, 41], [128, 40]], '#6d4a3d').line([[132, 40], [135, 41]], '#6d4a3d');
  part(p, (l) => l.poly([[111, 50], [130, 53], [130, 76], [111, 73]], white).poly([[130, 53], [149, 50], [149, 73], [130, 76]], paper), ink);
  p.rect(114, 54, 12, 2, grey[2]).rect(134, 55, 12, 7, grey[3]).oval(140, 58, 2, 2, grey[5]);
  for (let j = 0; j < 5; j++) p.line([[114, 59 + j * 3], [120, 60 + j * 3]], grey[4]).line([[122, 60 + j * 3], [127, 61 + j * 3]], grey[4]); for (let j = 0; j < 3; j++) p.line([[133, 66 + j * 3], [146, 64 + j * 3]], grey[4]);
  for (const x of [110, 150]) part(p, (l) => l.oval(x, 66, 2.4, 3, '#e2c3a8'), ink);

  // A basket with the next load.
  p.oval(47, 110, 26, 3, '#a8706c');
  part(p, (l) => l.blob([[26, 97], [30, 90], [38, 92], [46, 87], [56, 91], [64, 90], [68, 98], [48, 102]], white).blob([[36, 97], [40, 90], [48, 88], [54, 98]], red[4]).blob([[54, 98], [58, 91], [64, 91], [67, 98]], green[4]), ink);
  part(p, (l) => { l.poly([[23, 97], [71, 97], [66, 112], [28, 112]], (x, y) => ((Math.floor(x / 3) + Math.floor(y / 3)) % 2 ? beige[3] : beige[5])).rect(22, 96, 50, 2, beige[6]); }, ink);
  part(p, (l) => l.poly([[30, 98], [38, 98], [38, 105], [35, 108], [30, 106]], grey[4]).rect(30, 98, 8, 1, white), ink);
  // The sock that did not make it.
  part(p, (l) => l.poly([[86, 98], [92, 98], [92, 104], [98, 106], [98, 109], [89, 109], [86, 106]], green[4]).rect(86, 98, 6, 2, white).rect(94, 106, 4, 3, red[4]), ink);
  // The cat, on its favourite programme.
  p.oval(183, 110, 17, 3, '#a8706c');
  part(p, (l) => l.line([[190, 107], [201, 110], [208, 105], [206, 98]], grey[2], [6, 5, 4]).blob([[168, 110], [169, 97], [176, 88], [186, 88], [193, 97], [195, 110]], grey[3]).blob([[171, 84], [172, 77], [181, 75], [190, 77], [191, 84], [187, 90], [175, 90]], grey[3]).poly([[171, 80], [172, 71], [178, 76]], grey[3]).poly([[184, 76], [190, 71], [191, 80]], grey[3]), ink);
  for (const [a, b, c, d] of [[177, 77, 177, 81], [181, 76, 181, 82], [185, 77, 185, 81], [169, 100, 174, 101], [189, 100, 194, 101], [170, 105, 175, 106], [188, 105, 193, 106], [178, 94, 185, 94]]) p.line([[a, b], [c, d]], grey[1]);
  return p;
};
