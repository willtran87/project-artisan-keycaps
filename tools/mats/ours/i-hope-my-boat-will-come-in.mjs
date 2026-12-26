// Our own: it does come in. It is made of newspaper.
import { Pic, bands, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'Somebody waiting on a jetty with all their luggage as a ship sized paper boat comes out of the mist.';

const paper = ['#a9a294', '#c9bfad', '#e3d9c8', '#f3ecdd'], grey = ['#2c2d31', '#45464a', '#62625f', '#7a7a74', '#9d9b92'], teal = ['#4b7480', '#6a97a2', '#8fb4bc', '#b4ced0', '#d2dfda'], red = shades('#b9604f'), ink = grey[1], wood = shades('#8d7f6c'), lamp = '#f7dd9a';
const { sin, round } = Math;

export default (w, h) => {
  const p = new Pic(w, h, bands([teal[3], teal[4], paper[2], paper[3]], (x, y) => y / 66 - 0.0006 * (x - 130), { soft: 0.5 }));
  // Clouds in soft pencil: a line on top, slanted strokes under it.
  const hatch = (x, y, n, high, c) => { for (let i = 0; i < n; i += 4) { const k = high * (0.55 + 0.45 * sin((i / n) * Math.PI)) * (i % 8 ? 0.7 : 1); p.line([[x + i + k * 0.6, y - k / 2], [x + i, y + k / 2]], c); } };
  for (const [x, y, n, k, c] of [[4, 16, 62, 13, teal[2]], [58, 27, 46, 9, teal[2]], [92, 9, 40, 9, teal[2]], [208, 14, 50, 12, paper[1]], [232, 30, 30, 8, paper[1]], [6, 42, 30, 7, paper[1]]]) hatch(x, y, n, k, c);
  // Water: long pencil waves, closer together far off, mist where it starts.
  p.rect(0, 64, w, h, bands([paper[3], teal[4], teal[3], teal[2], teal[1]], (x, y) => (y - 64) / 50, { soft: 0.6 }));
  for (let r = 0; r < 9; r++) { const y = 68 + r * 3 + r * r * 0.35, long = 16 + r * 5; for (let x = -((r * 13) % long); x < w; x += long) p.curve([[x, y], [x + long * 0.25, y - 1 - r * 0.14], [x + long * 0.6, y + 0.6]], r < 3 ? teal[2] : r < 6 ? teal[1] : teal[0]); }
  // Its shadow in the water.
  for (let y = 96; y < 113; y++) { const n = 41 - (y - 96) * 1.7 + 3 * sin(y * 1.9); if (y % 3) p.rect(188 - n, y, n * 2, 1, y % 3 === 1 ? teal[1] : teal[0]); }

  // The paper boat: the peak behind, then the front with its folds.
  const T = [188, 9], L = [116, 41], M = [188, 64], R = [257, 39], A = [150, 96], B = [226, 96];
  const lines = (l, x0, y0, n, cols, slope, c, only) => { for (let i = 0; i < n; i++) for (const [a, b] of cols) { const y = y0 + i * 3, end = i % 5 === 4 ? b - 5 : b; for (let x = a; x < end; x++) if (only(x, y)) l.dot(x, y + round((x - x0) * slope), c); } };
  part(p, (l) => {
    l.poly([L, [188, 50], R, [226, 70], [150, 70]], paper[0]);
    l.poly([T, [146, 66], [188, 70]], paper[3]).poly([T, [188, 70], [229, 66]], paper[1]);
  }, ink);
  const peakL = (x, y) => y > 20 && x < 186 && x > 188 - (y - 9) * 0.68 + 2, peakR = (x, y) => y > 20 && x > 190 && x < 188 + (y - 9) * 0.68 - 2;
  p.rect(177, 28, 10, 2, grey[1]);
  lines(p, 188, 33, 11, [[150, 168], [171, 186]], 0, grey[4], peakL); lines(p, 188, 24, 14, [[191, 205], [208, 224]], 0, grey[4], peakR);
  p.line([T, [188, 66]], ink);
  part(p, (l) => { l.poly([L, M, R, B, A], paper[2]); l.poly([[188, 64], R, B, [188, 96]], paper[1]); l.poly([L, [150, 96], [158, 96], [135, 50]], paper[3]).poly([R, [226, 96], [218, 96], [239, 50]], paper[0]); }, ink);
  p.line([[118, 43], [158, 95]], paper[0]).line([[255, 41], [218, 95]], grey[4]).line([M, [188, 96]], ink);
  // Print: a headline, columns that lean with the paper, and a picture.
  const on = (x0, x1, y1) => (x, y) => x > x0 && x < x1 && y < y1;
  for (const [x, n] of [[141, 8], [151, 5], [158, 9], [169, 4], [175, 8]]) p.line([[x, 57 + (x - 141) * 0.31], [x + n, 57 + (x + n - 141) * 0.31]], ink, 1).line([[x, 58 + (x - 141) * 0.31], [x + n, 58 + (x + n - 141) * 0.31]], ink, 1);
  for (let i = 0; i < 8; i++) for (const [a, b] of [[153, 164], [167, 184]]) { const y = 67 + i * 3, a0 = Math.max(a, 146 + i * 2.6); if (y + (a - 146) * 0.31 < 88 && a0 < b) p.line([[a0, y + (a0 - 146) * 0.31], [i % 4 === 3 ? b - 4 : b, y + (b - 146) * 0.31]].map(([x, v]) => [x, Math.min(93, v)]), grey[4]); }
  part(p, (l) => l.poly([[194, 68], [210, 63], [210, 82], [194, 87]], paper[2]).poly([[194, 80], [199, 74], [204, 77], [210, 70], [210, 82], [194, 87]], grey[3]).oval(199, 71, 1.5, 1.5, grey[4]), grey[2]);
  for (let i = 0; i < 9; i++) p.line([[213, 62 + i * 3], [Math.min(232, 243 - i * 3), 62 + i * 3 - (Math.min(232, 243 - i * 3) - 213) * 0.33]], grey[3]);
  p.line([[194, 91], [208, 87]], grey[3]).line([[194, 94], [214, 88]], grey[3]);
  // A lantern at the peak, and the wave it pushes.
  part(p, (l) => l.rect(187, 3, 3, 4, lamp).rect(186, 2, 5, 1, grey[2]).rect(188, 7, 1, 3, grey[2]), ink);
  for (const [x, y, n] of [[142, 97, 26], [174, 98, 34], [214, 97, 22], [134, 101, 18], [222, 101, 20]]) p.rect(x, y, n, 1, paper[3]);

  // The jetty.
  for (const x of [8, 38, 68, 98]) part(p, (l) => l.rect(x, 94, 5, 24, wood[3]).rect(x, 94, 2, 24, wood[4]), ink);
  part(p, (l) => { l.rect(-2, 88, 112, 7, wood[4]).rect(-2, 88, 112, 2, wood[5]); for (let x = 6; x < 110; x += 9) l.rect(x, 90, 1, 5, wood[2]); }, ink);
  for (const x of [8, 38, 68, 98]) p.rect(x - 3, 109, 11, 1, paper[3]);
  // A clock on a post, not that it helps.
  part(p, (l) => l.rect(13, 34, 3, 54, grey[2]).rect(13, 34, 1, 54, grey[4]).rect(10, 84, 9, 4, grey[2]).rect(12, 48, 5, 2, grey[3]).oval(14, 26, 10, 10, grey[2]).oval(14, 26, 8, 8, paper[3]), ink);
  p.line([[14, 26], [14, 20]], ink).line([[14, 26], [18, 28]], ink); for (const [x, y] of [[14, 19], [21, 26], [14, 33], [7, 26]]) p.dot(x, y, grey[3]);
  // The luggage: trunk, case, hat box, a plant, a bird that would rather have stayed.
  const box = (x, y, a, b, c, d) => part(p, (l) => l.rect(x, y, a, b, c[1]).rect(x, y, a, 2, c[2]).rect(x + a - 3, y, 3, b, c[0]).rect(x + 4, y, 2, b, d).rect(x + a - 8, y, 2, b, d), ink);
  box(27, 72, 30, 16, [teal[0], teal[1], teal[2]], paper[2]); box(30, 61, 23, 11, [wood[2], wood[4], wood[5]], wood[1]); p.rect(38, 59, 7, 1, ink);
  part(p, (l) => l.rect(35, 52, 14, 9, paper[2]).rect(45, 52, 4, 9, paper[1]).rect(34, 50, 16, 3, paper[3]), ink); for (let x = 36; x < 49; x += 4) p.rect(x, 54, 1, 6, red[4]);
  part(p, (l) => l.poly([[59, 79], [70, 79], [68, 88], [61, 88]], red[4]).rect(66, 80, 3, 8, red[3]).rect(58, 78, 13, 2, red[5]), ink);
  for (const [a, b] of [[-9, -11], [-5, -18], [1, -21], [6, -16], [9, -9]]) part(p, (l) => l.curve([[64, 78], [64 + a * 0.6, 78 + b * 0.7], [64 + a, 78 + b]], a < 0 ? teal[1] : teal[0], [2, 4, 1]), ink);
  // The one who waits, on the last case, hat on, scarf blowing about.
  box(80, 77, 20, 11, [grey[1], grey[3], grey[4]], grey[2]);
  part(p, (l) => l.line([[92, 74], [102, 75], [103, 86]], grey[2], 5).rect(101, 85, 7, 3, grey[0]), ink);
  part(p, (l) => l.blob([[82, 78], [81, 66], [85, 58], [92, 57], [96, 63], [97, 72], [98, 78]], teal[1]).each((c, x) => (x < 85 ? teal[2] : x > 93 ? teal[0] : c)), ink);
  part(p, (l) => l.line([[89, 62], [92, 70], [101, 72]], teal[2], 4).rect(100, 71, 3, 3, paper[2]), ink);
  part(p, (l) => l.oval(91, 50, 5, 5.5, paper[2]).rect(96, 50, 2, 2, paper[2]).poly([[85, 47], [90, 46], [89, 53], [86, 54]], grey[2]), ink); p.rect(94, 49, 1, 2, ink).rect(94, 54, 2, 1, ink);
  part(p, (l) => l.rect(83, 44, 17, 2, grey[2]).poly([[86, 44], [87, 38], [96, 38], [97, 44]], grey[3]).rect(86, 42, 11, 2, red[4]), ink);
  part(p, (l) => l.curve([[86, 58], [77, 55], [70, 58], [63, 54]], red[4], [4, 4, 5]).rect(85, 56, 11, 4, red[4]).rect(85, 56, 11, 1, red[5]), ink);
  // The post the boat will be tied to, rope ready.
  part(p, (l) => l.rect(105, 78, 4, 11, wood[4]).rect(105, 78, 1, 11, wood[5]).rect(104, 82, 6, 1, paper[2]).rect(104, 84, 6, 1, paper[2]), ink);
  // A gull on the clock. It is waiting for sandwiches.
  p.stamp(5, 7, `
.........iiii...
........iwwwwi..
........iwwiwoo.
...iiiiiiwwwwi..
.iissssswwwwwi..
iggssssswwwwi...
.iiisswwwwwi....
....iiwwwii.....
......ioio......`, { i: ink, w: paper[3], s: grey[4], g: grey[1], o: red[4] });
  return p;
};
