// Our own: a see-through game machine, and the crew inside that keeps it going while you lose.
import { Pic, hash, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A clear purple game machine with a tiny crew inside, one of them running in a wheel for power.';

const deep = '#4a3d60', dim = '#64537c', body = '#7c6a93', mid = '#9684ab', pale = '#b6aac4', white = '#eae8ea', ink = '#2a2140', board = shades('#5a8a86'), gold = shades('#d9b25f'), orange = shades('#d98a58'), metal = ['#6d6580', '#8f88a0', '#b9b3c6', '#dcd8e4'], lcd = ['#3d4a4e', '#6f8580', '#a5b8a4', '#c6d4b8'], skin = '#edc3a2';

export default (w, h) => {
  // A desk by a window: the light falls over it in two bars.
  const p = new Pic(w, h, '#d3cbdc');
  p.poly([[-10, 115], [60, 0], [100, 0], [30, 115]], '#e4deea').poly([[190, 115], [262, 0], [290, 0], [230, 115]], '#e4deea');
  p.blob([[8, 20], [24, 9], [240, 9], [257, 22], [257, 98], [244, 113], [24, 113], [8, 104]], pale);

  // The shell. What is inside shows through, so that comes next.
  const round = (l, x, y, a, b, r, c) => l.rect(x + r, y, a - r * 2, b, c).rect(x, y + r, a, b - r * 2, c).oval(x + r, y + r, r, r, c).oval(x + a - r - 1, y + r, r, r, c).oval(x + r, y + b - r - 1, r, r, c).oval(x + a - r - 1, y + b - r - 1, r, r, c);
  const shell = part(p, (l) => { round(l, 5, 3, 248, 106, 17, mid); round(l, 8, 6, 242, 100, 14, body); }, ink);
  const inside = (x, y) => shell.get(x, y) === body;

  // The board on the left, with its lines and parts, and the one on the right.
  for (const [x, n] of [[13, 60], [187, 58]]) {
    part(p, (l) => round(l, x, 12, n, 56, 7, board[2]), deep);
    for (let i = 0; i < 9; i++) { const y = 18 + i * 5, a = x + 5 + (i % 3) * 5, b = x + n - 6, k = i % 2 ? 6 : -4; p.line([[a, y], [a + 18, y], [a + 18 + Math.abs(k), y + k], [b, y + k]], i % 3 ? board[4] : board[3]).rect(a - 1, y - 1, 2, 2, gold[4]).rect(b, y + k - 1, 2, 2, gold[4]); }
  }
  const chip = (x, y, a, b) => part(p, (l) => { l.rect(x, y, a, b, ink).rect(x, y, a, 1, dim).rect(x + 2, y + 2, 2, 1, metal[1]); for (let i = x + 1; i < x + a; i += 3) l.rect(i, y - 2, 1, 2, metal[2]).rect(i, y + b, 1, 2, metal[2]); });
  chip(55, 18, 13, 8); chip(17, 57, 16, 7); chip(191, 16, 15, 8); chip(230, 55, 11, 7);
  for (const [x, y, c] of [[60, 34, orange], [66, 34, gold], [60, 45, gold], [236, 18, orange], [242, 20, orange], [192, 62, gold]]) part(p, (l) => l.rect(x, y, 4, 7, c[4]).rect(x, y, 1, 7, c[6]).rect(x + 3, y, 1, 7, c[2]).rect(x, y, 4, 1, metal[3]), ink);

  // Two batteries, a spring at the end of each, and the speaker.
  for (const y of [75, 89]) { part(p, (l) => l.rect(16, y, 46, 10, deep).rect(16, y, 13, 10, orange[4]).rect(62, y + 3, 3, 4, metal[3]).rect(16, y + 1, 46, 1, dim).rect(16, y + 1, 13, 1, orange[6]).rect(16, y + 8, 46, 2, ink).rect(16, y + 8, 13, 2, orange[2]).rect(36, y + 4, 5, 1, white).rect(38, y + 2, 1, 5, white), ink); }
  part(p, (l) => l.oval(223, 88, 16, 16, metal[1]).oval(223, 88, 14, 14, metal[0]).oval(223, 88, 11, 11, deep).oval(222, 87, 6, 6, metal[1]).oval(221, 86, 4, 4, metal[2]), ink);
  p.ring(223, 88, 9, 9, dim).curve([[208, 80], [198, 72], [194, 66]], orange[4]).curve([[209, 92], [196, 88], [188, 74]], gold[4]);

  // The engine room under the screen. The one in the wheel makes the power.
  p.rect(74, 80, 114, 26, deep).rect(74, 80, 114, 1, ink).rect(74, 103, 114, 3, metal[0]).rect(74, 103, 114, 1, metal[2]);
  for (let x = 78; x < 186; x += 9) p.rect(x, 82, 5, 1, dim).dot(x + 7, 105, ink);
  // Somebody tiny in a white coat, seen from the side.
  const crew = (x, y, arm, legs, turn = 1, hair = '#5a3a52') => part(p, (l) => { l.rect(x - 1, y - 8, 4, 6, '#ffffff').rect(turn > 0 ? x - 1 : x + 2, y - 8, 1, 6, metal[2]).rect(x - 1, y - 12, 4, 4, skin).rect(x - 1, y - 13, 4, 2, hair).rect(turn > 0 ? x - 1 : x + 2, y - 12, 1, 3, hair).line([[x, y - 2], [x + legs[0], y]], pale).line([[x + 2, y - 2], [x + legs[1], y]], mid).line([[x + 1, y - 7], arm], '#ffffff').dot(...arm, skin); }, ink);
  p.ring(93, 92, 11, 11, metal[3], 0, 2).ring(93, 92, 9, 9, metal[0]); for (let i = 0; i < 8; i++) p.line([[93 + 10 * Math.cos(i * 0.785), 92 + 10 * Math.sin(i * 0.785)], [93 + 8 * Math.cos(i * 0.785), 92 + 8 * Math.sin(i * 0.785)]], metal[2]);
  crew(92, 101, [97, 92], [-3, 5], 1, '#8a4b3a');
  p.line([[104, 87], [118, 89]], gold[3]).line([[104, 97], [118, 97]], gold[3]);
  part(p, (l) => l.rect(118, 87, 17, 16, gold[4]).rect(118, 87, 17, 2, gold[6]).rect(131, 89, 4, 14, gold[2]).oval(124, 95, 4, 4, white).line([[124, 95], [127, 92]], orange[2]).rect(121, 83, 3, 4, metal[2]).rect(128, 83, 3, 4, metal[2]), ink);
  p.curve([[122, 82], [126, 79], [129, 82]], white);
  crew(141, 102, [137, 91], [-1, 3], -1); p.line([[136, 88], [138, 93]], metal[3]).rect(135, 86, 2, 2, orange[4]);
  part(p, (l) => l.rect(152, 90, 8, 13, board[4]).rect(152, 90, 2, 13, board[6]).rect(158, 90, 2, 13, board[2]).rect(152, 90, 8, 2, metal[3]), ink);
  // This one is asleep, sitting against a part.
  part(p, (l) => l.rect(162, 95, 4, 7, '#ffffff').rect(162, 91, 4, 4, skin).rect(162, 90, 4, 2, '#5a3a52').rect(161, 91, 1, 3, '#5a3a52').rect(165, 100, 6, 2, pale).rect(170, 98, 2, 4, ink).line([[164, 97], [167, 99]], '#ffffff'), ink);
  p.rect(168, 91, 3, 1, white).dot(169, 90, white).rect(172, 87, 4, 1, white).dot(174, 86, white).dot(173, 85, white);
  crew(181, 102, [184, 94], [0, 2], 1, '#c0763f');

  // The screen in its frame. You had three lives, and that was a while ago.
  part(p, (l) => { round(l, 74, 9, 114, 69, 6, deep); l.rect(74, 14, 1, 58, dim); }, ink);
  p.rect(83, 15, 96, 56, lcd[3]).rect(83, 15, 96, 1, lcd[1]).rect(83, 15, 1, 56, lcd[1]);
  const S = (x, y, a, b, c) => p.rect(83 + x, 15 + y, a, b, c);
  for (const [x, y, n] of [[10, 13, 14], [44, 8, 18], [72, 16, 12]]) S(x, y, n, 3, lcd[2]), S(x + 3, y - 2, n - 7, 2, lcd[2]);
  for (let x = 1; x < 96; x++) { const t = 37 + Math.round(4 * Math.sin(x / 9) + 2 * Math.sin(x / 4)); S(x, t, 1, 56 - t, lcd[2]); }
  for (const [x, n] of [[1, 34], [58, 38]]) { S(x, 44, n, 12, lcd[1]); S(x, 44, n, 2, lcd[0]); for (let i = x + 3; i < x + n - 3; i += 7) S(i, 48 + (i % 3), 4, 1, lcd[0]); }
  S(35, 48, 23, 8, lcd[3]); for (let x = 36; x < 57; x += 5) p.poly([[83 + x, 71], [85 + x, 64], [88 + x, 71]], lcd[0]);
  p.stamp(125, 45, `
..aaaa..
a.a..a.a
aaa..aaa
..aaaa..
...aa...
..aaaa..
.aa..aa.
.a....a.`, { a: lcd[0] });
  for (const x of [87, 96, 105]) p.stamp(x, 19, `
.a.a.
a.a.a
a...a
.a.a.
..a..`, { a: lcd[0] });
  p.stamp(83 + 70, 47, `
...aaaa..
..a.aa.a.
.aaaaaaaa
aa.aaaa.a
a.a.aa.a.`, { a: lcd[0] }); // whatever it was that you ran into
  for (const [x, y] of [[80, 6], [84, 6], [88, 6]]) S(x, y, 3, 5, lcd[0]);
  p.line([[84, 70], [84, 16]], lcd[1]);

  // What sticks out of the shell: the cross, two round buttons, two small ones, the screws, and the shine.
  part(p, (l) => l.rect(24, 33, 26, 9, metal[2]).rect(33, 24, 9, 26, metal[2]).rect(24, 33, 26, 1, white).rect(33, 24, 9, 1, white).rect(24, 41, 9, 2, metal[0]).rect(42, 41, 8, 2, metal[0]).rect(33, 49, 9, 2, metal[0]).oval(37, 37, 2, 2, metal[1]), ink);
  for (const [x, y] of [[230, 33], [210, 46]]) part(p, (l) => l.oval(x, y + 2, 8, 8, metal[0]).oval(x, y, 8, 8, metal[2]).oval(x - 1, y - 1, 6, 6, metal[3]).oval(x - 3, y - 4, 2, 1, '#ffffff'), ink);
  for (const [x, y] of [[13, 11], [245, 11], [13, 101], [245, 101]]) part(p, (l) => l.oval(x, y, 3, 3, metal[2]).line([[x - 2, y + 1], [x + 2, y - 1]], ink), ink);
  p.each((c, x, y) => { const t = x + y * 0.62; return inside(x, y) && c === body && ((t > 62 && t < 74) || (t > 78 && t < 82) || (t > 238 && t < 254)) ? mid : c; });
  p.line([[22, 4], [238, 4]], white).curve([[6, 20], [9, 10], [20, 4]], white).rect(6, 20, 1, 62, pale).line([[24, 107], [236, 107]], dim).rect(251, 22, 1, 66, dim);
  part(p, (l) => l.rect(246, 0, 5, 3, metal[1]).rect(150, 0, 24, 3, deep), ink);
  return p;
};
