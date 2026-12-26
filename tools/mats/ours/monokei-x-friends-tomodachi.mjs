// Our own: two friends, two windows, two tins and a string.
import { Pic, bands, hash, shades, smooth } from '../kit.mjs';
import { cloud, part, petals } from '../bits.mjs';

export const shows = 'Two friends talking on a tin can telephone, from window to window across a narrow lane.';

const pink = '#f0e1e6', plum = shades('#7d62a8'), red = shades('#cf5b6e'), sun = shades('#e58a45'), navy = shades('#3f3c78'), ink = '#262348', white = '#fdf6f2', skin = ['#f3c3a4', '#c98a68'], leaf = shades('#6d9a8a'), gold = '#f6c86a';

export default (w, h) => {
  const p = new Pic(w, h, bands(['#d9c5e4', '#e7d2e2', pink, '#f8e0d2'], (x, y) => y / 66, { soft: 0.5 }));
  cloud(p, 102, 21, 28, [white, '#f8eaf0', pink], null, 4);
  cloud(p, 74, 31, 18, [white, '#f8eaf0'], null, 7);

  // The lane between them goes up in steps, past the backs of other people's houses, to a small red gate.
  p.poly([[60, 60], [74, 46], [82, 40], [82, 104], [60, 104]], plum[5]).poly([[126, 58], [112, 46], [102, 40], [102, 104], [126, 104]], red[5]);
  part(p, (l) => l.rect(74, 44, 16, 24, sun[5]).poly([[71, 45], [82, 35], [93, 45]], navy[4]).rect(78, 50, 5, 6, white), plum[2]);
  part(p, (l) => l.rect(97, 48, 15, 22, pink).poly([[94, 49], [104, 40], [115, 49]], sun[4]).rect(101, 54, 5, 6, navy[5]), plum[2]);
  part(p, (l) => l.oval(92, 58, 7, 6, leaf[4]).oval(89, 56, 3, 2, leaf[5]), plum[2]);
  part(p, (l) => l.rect(86, 58, 2, 10, red[3]).rect(97, 58, 2, 10, red[3]).rect(83, 56, 19, 2, red[4]).rect(85, 60, 15, 1, red[3]), ink);
  for (let k = 0; k < 9; k++) { const y = 68 + Math.round(k * 2.4 + k * k * 0.25), n = 9 + k * 3.4; p.poly([[92 - n, y], [92 + n, y], [92 + n + 4, y + 7], [92 - n - 4, y + 7]], k % 2 ? '#c9b3d6' : '#d9c5e4').rect(Math.round(92 - n), y, Math.round(n * 2), 1, white); }
  // A cat half way up, who hears both sides.
  part(p, (l) => l.stamp(87, 74, `
o...o......
oo.oo......
ooooo......
oiooi......
owwwo......
.ooo.....oo
.oooo.....o
.wwooo....o
.wwoooo..oo
.woooooooo.
.wowooooo..`, { o: sun[4], w: white, i: ink }), ink);

  // The two houses. Boards on one, bricks on the other, and roofs with round tiles.
  part(p, (l) => l.rect(-2, 14, 64, 92, plum[4]), ink);
  for (let y = 20; y < 76; y += 5) p.rect(0, y, 61, 1, plum[3]);
  part(p, (l) => l.rect(124, 14, 64, 92, red[4]), ink);
  for (let y = 20, k = 0; y < 76; y += 4, k++) for (let x = 126 + (k % 2) * 5; x < w; x += 10) p.rect(x, y, 5, 1, red[3]);
  p.rect(59, 15, 3, 90, plum[2]).rect(125, 15, 2, 90, red[5]);
  const roof = (x0, x1, c) => { part(p, (l) => l.poly([[x0, 16], [x1, 16], [x1 + (x0 < 0 ? -9 : 0), -2], [x0 + (x0 < 0 ? 0 : 9), -2]], c[4]), ink); for (let x = x0 + 3; x < x1; x += 7) part(p, (l) => l.rect(x - 2, 13, 5, 4, c[5]).rect(x - 1, 17, 3, 1, c[4]).rect(x + 2, 13, 1, 4, c[3]), ink); for (let x = Math.max(0, x0 + 6); x < x1 - 5; x += 7) p.rect(x, 0, 1, 11, c[2]); };
  roof(-4, 69, navy);
  roof(117, 190, sun);

  // A window: shutters, the room behind, whoever lives there, and a sill to lean on.
  const room = (x, wall, shut) => {
    part(p, (l) => l.rect(x, 26, 36, 38, white), ink);
    p.rect(x + 2, 28, 32, 36, wall[2]).rect(x + 2, 28, 32, 1, ink);
    for (const s of [x - 9, x + 37]) { part(p, (l) => l.rect(s, 26, 8, 38, shut[4]).rect(s, 26, 1, 38, shut[6]), ink); for (let y = 29; y < 62; y += 3) p.rect(s + 2, y, 5, 1, shut[2]); }
  };
  room(13, navy, sun);
  room(136, plum, navy);
  // Behind them: a lamp and a shelf, a poster with a moon.
  p.rect(16, 36, 11, 1, sun[3]).rect(17, 31, 2, 5, red[4]).rect(20, 32, 2, 4, gold).rect(23, 30, 2, 6, leaf[4]);
  part(p, (l) => l.rect(158, 31, 10, 13, pink).oval(163, 37, 3, 3, gold), ink);

  // The friends: one tells it, the other one is not going to believe it.
  part(p, (l) => l.blob([[17, 66], [19, 56], [26, 52], [36, 52], [43, 57], [45, 66]], gold).each((c, x, y) => (y % 4 < 1 ? sun[4] : c)), ink);
  part(p, (l) => l.blob([[21, 56], [19, 41], [24, 33], [34, 31], [41, 36], [42, 44], [30, 56]], '#4a2f4f').oval(23, 34, 4, 4, '#4a2f4f'), ink);
  part(p, (l) => l.oval(34, 43, 8, 8, skin[0]), ink); p.poly([[25, 44], [26, 35], [35, 32], [42, 37], [40, 40], [33, 38], [29, 46]], '#4a2f4f').rect(22, 34, 4, 1, red[4]);
  p.rect(33, 42, 2, 3, ink).rect(39, 42, 2, 3, ink).oval(32, 47, 1.4, 0.8, red[5]).rect(36, 47, 4, 3, red[2]).rect(36, 47, 4, 1, white);
  part(p, (l) => l.blob([[142, 66], [144, 57], [150, 53], [160, 53], [167, 57], [169, 66]], leaf[4]).rect(152, 53, 7, 2, white), ink);
  part(p, (l) => l.oval(152, 43, 8, 8, skin[1]), ink); part(p, (l) => l.blob([[144, 41], [144, 34], [151, 30], [160, 33], [164, 41], [161, 51], [157, 44], [152, 38]], ink), null);
  p.rect(146, 42, 2, 3, ink).rect(152, 42, 2, 3, ink).rect(145, 39, 3, 1, ink).rect(152, 39, 3, 1, ink).line([[147, 48], [151, 48], [152, 47]], ink).rect(155, 46, 2, 1, red[4]);

  // Arms, tins, and the string, a little slack, with a sparrow listening in.
  part(p, (l) => l.line([[41, 62], [50, 58], [49, 51]], gold, 5).oval(49, 49, 2.4, 2.4, skin[0]), ink);
  part(p, (l) => l.poly([[43, 44], [51, 43], [51, 51], [43, 50]], '#b9b3cf').rect(43, 44, 1, 7, white).rect(47, 44, 1, 7, red[4]).rect(50, 43, 1, 9, plum[2]), ink);
  part(p, (l) => l.line([[146, 62], [137, 58], [137, 51]], leaf[4], 5).oval(137, 50, 2.4, 2.4, skin[1]), ink);
  part(p, (l) => l.poly([[135, 43], [143, 44], [143, 50], [135, 51]], '#b9b3cf').rect(142, 44, 1, 7, plum[2]).rect(139, 44, 1, 7, sun[4]).rect(135, 43, 1, 9, white), ink);
  const string = smooth([[52, 47], [74, 50], [93, 51], [112, 50], [134, 47]], false, 10); p.line(string.map(([x, y]) => [x, y + 1]), ink).line(string, white);
  part(p, (l) => l.stamp(64, 43, `
...bb..
..bibbg
.bbbb..
bbbww..
b.ww...`, { b: navy[5], i: ink, g: gold, w: white }), ink);

  // Sills, with a cup each: there was room for it after all.
  for (const [x, c] of [[4, plum], [127, red]]) part(p, (l) => l.rect(x, 64, 54, 4, white).rect(x, 67, 54, 1, c[5]), ink);
  const cup = (x, c) => { part(p, (l) => l.rect(x, 58, 6, 6, c[4]).rect(x, 58, 6, 1, white).rect(x, 59, 1, 5, c[6]).rect(x + 6, 59, 3, 1, c[4]).rect(x + 8, 59, 1, 4, c[4]).rect(x + 6, 62, 3, 1, c[4]), ink); p.curve([[x + 2, 56], [x + 4, 53], [x + 2, 50]], pink); };
  cup(18, red); cup(161, sun);

  // Street level: a baker with an awning, a flower shop with another, and what stands outside.
  const awning = (x, n, a) => { p.rect(x, 80, n, 26, ink); part(p, (l) => { for (let i = 0; i < n; i++) { const s = Math.floor(i / 6) % 2; l.rect(x + i, 74, 1, 9, s ? white : a[4]); if (i % 6 > 0 && i % 6 < 5) l.rect(x + i, 83, 1, 2, s ? '#e7d2e2' : a[3]); } l.rect(x, 74, n, 1, a[6]); }, ink); };
  awning(2, 54, red);
  part(p, (l) => l.rect(4, 87, 34, 12, gold).rect(4, 99, 34, 6, sun[3]).rect(41, 87, 13, 18, sun[4]).rect(43, 89, 9, 7, gold), ink);
  p.rect(5, 94, 32, 1, sun[2]); for (const [x, y] of [[7, 91], [14, 91], [21, 91], [29, 91], [9, 97], [19, 97], [29, 97]]) p.rect(x, y, 5, 3, sun[4]).rect(x, y, 5, 1, sun[5]).dot(x + 1, y + 1, sun[2]).dot(x + 3, y + 1, sun[2]);
  awning(129, 54, plum);
  part(p, (l) => l.rect(131, 87, 12, 18, plum[5]).rect(133, 89, 8, 8, pink).rect(146, 87, 36, 18, navy[3]), ink);
  for (const [x, y, c] of [[151, 97, red], [161, 97, sun], [171, 97, plum], [179, 97, red], [156, 104, plum], [166, 104, red], [175, 104, sun]]) part(p, (l) => l.rect(x - 2, y - 1, 5, 4, white).oval(x, y - 4, 4, 3, leaf[3]).rect(x - 3, y - 6, 2, 2, c[5]).rect(x + 1, y - 7, 2, 2, c[5]).rect(x - 1, y - 4, 2, 2, c[4]).rect(x + 3, y - 4, 2, 2, c[5]), ink);
  petals(p, 16, [white, red[5]], 5, (x, y) => x > 66 && x < 120 && y > 20);
  return p;
};
