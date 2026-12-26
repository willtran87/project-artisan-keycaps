// Our own: an old game about a koi, and the koi has left it. The water came too.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { keycap, part } from '../bits.mjs';

export const shows = 'A blocky koi jumping out of an old computer screen, with square water pouring over the desk and keyboard.';

const ink = '#0d1420', navy = '#1e2735', wall = '#273243', slate = '#3b4a5b', steel = '#586a7a', mist = '#94a7b4', fog = '#bcc7cf', white = '#f1f0f1', pale = '#e4e2e4', amber = '#e8a85c', box = shades('#a9b1b5');
const { floor, round, sin } = Math;

/** The koi, one letter to a block of 3 x 3 dots. i a line, w white, p in the shade, s its dark spots, f a fin. */
const KOI = `
................iiiiii...........
...............iffffffii.........
iii..........iiiiifffiiiii.......
iffii.......isswwwssssswwiii.....
.iffffii...isssswwwsssswwwwwii...
..iffffiiiissssswwwwsswwwwwwwwi..
...iffffwwsssswwwwwwwwwwwiwwwwwi.
..iffffwwwwsswwwwwwwwwwwwwwwwwwi.
.iffffiiiwwwwwwwwwwwwwppwwwwiii..
iffiii...iippppppffffpppppiii.w..
iii........iiiiiiiffffiii......w.
..................iifffi.........
....................iiii.........`;

export default (w, h) => {
  const p = new Pic(w, h, wall), cell = (i, j, c) => p.rect(i * 3, j * 3, 3, 3, c);
  // The wall in strips, and a window with rain and a town in it.
  for (let x = 0; x < w; x += 26) p.rect(x, 0, 13, 78, '#2a3648');
  part(p, (l) => l.rect(190, 5, 62, 52, mist).rect(190, 5, 62, 1, pale).rect(193, 8, 56, 46, navy), ink);
  for (const [x, y, n] of [[193, 34, 9], [202, 28, 8], [210, 38, 11], [221, 24, 8], [229, 32, 10], [239, 37, 10]]) { p.rect(x, y, n, 54 - y, slate); for (let j = y + 3; j < 50; j += 5) for (let i = x + 2; i < x + n - 2; i += 3) if (hash(i, j, 1, 1) > 0.5) p.rect(i, j, 1, 2, amber); }
  for (let i = 0; i < 34; i++) { const x = 194 + floor(hash(i, 1, 2, 1) * 53), y = 9 + floor(hash(i, 2, 2, 1) * 40); p.line([[x, y], [x - 1, y + 3]], steel); }
  p.rect(220, 8, 2, 46, mist).rect(193, 30, 56, 2, mist);
  part(p, (l) => l.rect(186, 57, 70, 4, fog), ink);

  // The desk.
  p.rect(0, 74, w, 34, bands([slate, '#334152', '#2d3a4a'], (x, y) => (y - 74) / 34, { soft: 0.5 })).rect(0, 74, w, 1, ink).rect(0, 75, w, 1, steel).rect(0, 106, w, 2, steel).rect(0, 108, w, 7, navy).rect(0, 108, w, 1, ink);

  // The computer: a case under a deep screen.
  part(p, (l) => l.rect(10, 70, 112, 20, box[3]).rect(10, 70, 112, 2, box[5]).rect(10, 86, 112, 4, box[2]).rect(112, 72, 10, 18, box[2]), ink);
  p.rect(20, 77, 30, 2, ink).rect(20, 82, 30, 2, ink).rect(30, 76, 8, 1, box[1]).rect(58, 78, 8, 3, box[1]);
  part(p, (l) => l.poly([[14, 4], [118, 4], [122, 9], [122, 66], [116, 70], [16, 70], [10, 66], [10, 9]], box[4]).rect(14, 4, 104, 2, box[6]).rect(116, 9, 6, 57, box[2]).rect(12, 65, 108, 5, box[3]), ink);
  part(p, (l) => l.poly([[24, 11], [106, 11], [110, 15], [110, 56], [106, 60], [24, 60], [20, 56], [20, 15]], navy), box[1]);
  p.rect(100, 63, 8, 2, amber).rect(20, 63, 14, 2, box[1]).rect(37, 63, 6, 2, box[1]);
  // What is on it: a square moon, a cloud, and a sea in blocks.
  const glass = (i, j) => i > 6 && i < 37 && j > 3 && j < 20 && !((i === 7 || i === 36) && (j === 4 || j === 19));
  for (const [i, j, n] of [[10, 6, 3], [9, 7, 5], [9, 8, 5], [9, 9, 5], [10, 10, 3]]) for (let k = 0; k < n; k++) cell(i + k, j, pale);
  for (const [i, j, n] of [[22, 6, 6], [20, 7, 10], [30, 11, 5], [15, 12, 4]]) for (let k = 0; k < n; k++) cell(i + k, j, slate);
  const wave = (i) => 14 - round(1.2 * sin(i / 2.2) + (i > 24 ? (i - 24) * 0.18 : 0));
  for (let i = 7; i < 37; i++) for (let j = wave(i); j < 20; j++) if (glass(i, j)) cell(i, j, j === wave(i) ? white : j === wave(i) + 1 ? fog : (i + j * 2) % 7 < 2 ? mist : steel);

  // The water that got out: over the edge of the screen, down the front and across the desk.
  const rows = [[27, 14, 72], [28, 8, 80], [29, 5, 87], [30, 3, 87], [31, 5, 87], [32, 4, 87], [33, 8, 87], [34, 7, 87], [35, 12, 87]];
  for (const [j, a, b] of rows) for (let i = a; i < b; i++) { const run = floor((i + j * 7) / 6), c = hash(run, j, 4, 1); cell(i, j, i === a || j === 27 || (j === 28 && (i < 14 || i > 71)) ? white : c > 0.72 ? mist : c < 0.16 ? slate : steel); }
  for (let i = 28; i < 42; i++) for (let j = (i < 37 ? 18 : i - 18) + (i < 30 ? 1 : 0); j < 31; j++) cell(i, j, j > 28 ? ((i + j) % 3 ? white : fog) : i === 28 || i === 41 ? white : [mist, fog, mist, steel, mist, mist, white, mist, steel, mist, fog, mist, mist, steel][i - 28]);
  for (const i of [26, 27, 42, 43, 44]) cell(i, 30, white);
  // It runs off the front of the desk.
  for (const [i, n] of [[14, 1], [15, 3], [23, 3], [24, 1], [47, 1], [48, 3], [49, 2], [58, 2], [70, 3], [71, 2], [72, 1], [82, 2]]) for (let k = 0; k < n; k++) cell(i, 36 + k, k === n - 1 ? white : mist);

  // The keyboard, afloat, and its Esc key on the way out.
  part(p, (l) => {
    l.poly([[148, 80], [234, 80], [244, 101], [138, 101]], box[2]).poly([[150, 81], [232, 81], [241, 98], [141, 98]], ink).rect(139, 99, 105, 4, box[3]).rect(139, 99, 105, 1, box[5]);
    for (let j = 0; j < 4; j++) { const y = 82 + j * 4, x0 = 150 - j * 2.2, x1 = 232 + j * 2.2, n = 14, k = (x1 - x0) / n; for (let i = 0; i < n; i++) { if ((j === 0 && i === 0) || (j === 3 && i > 3 && i < 10)) continue; const a = round(x0 + i * k), b = round(x0 + (i + 1) * k) - 1; l.rect(a, y, b - a, 3, i < 1 || i > 12 ? mist : pale).rect(a, y + 2, b - a, 1, i < 1 || i > 12 ? steel : mist); } if (j === 3) { const a = round(x0 + 4 * k), b = round(x0 + 10 * k) - 1; l.rect(a, y, b - a, 3, pale).rect(a, y + 2, b - a, 1, mist); } }
  }, ink);
  keycap(p, 119, 90, 13, shades(amber), ink); p.rect(123, 92, 5, 1, ink);
  // Two floppy disks that float quite well.
  for (const [x, y, c, d] of [[34, 91, slate, mist], [66, 97, shades(amber)[3], fog]]) { part(p, (l) => l.rect(x, y, 14, 11, c).rect(x + 3, y, 8, 4, d).rect(x + 8, y + 1, 2, 2, ink).rect(x + 2, y + 6, 10, 5, pale).rect(x + 3, y + 8, 7, 1, mist), ink); p.rect(x - 3, y + 11, 20, 1, white); }
  p.rect(116, 101, 19, 1, white).rect(134, 104, 116, 1, white);

  // The koi, going for the window.
  const l = p.layer(), key = { i: ink, w: white, p: fog, s: slate, f: mist }; KOI.replace(/^\n/, '').split('\n').forEach((row, j) => [...row].forEach((c, i) => { if (key[c]) l.rect(78 + i * 3, 6 + j * 3, 3, 3, key[c]); }));
  p.put(l);
  for (const [i, j] of [[25, 4], [24, 8], [36, 16], [40, 17], [44, 16], [47, 14], [52, 15], [58, 13], [46, 20], [50, 19]]) cell(i, j, i % 2 ? white : mist);
  return p;
};
