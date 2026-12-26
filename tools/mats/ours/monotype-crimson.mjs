// Our own: a wave as long as a galaxy, and an astronaut who has waited years for it.
import { Pic, bands, hash, smooth } from '../kit.mjs';
import { part, stars } from '../bits.mjs';

export const shows = 'An astronaut surfing a huge crimson wave through space, past an eclipse, with a fin not far behind.';

const black = '#0b0709', night = ['#0b0709', '#140a0d', '#1f0d11', '#2c1015'], red = ['#2c1015', '#460c12', '#6e0e13', '#94121a', '#b5161e', '#d01a22', '#e8454a', '#f58a86'], pale = '#e8e4ea', shade = '#b3a9b8', dusk = '#6d6172', amber = '#ffb46b', ink = '#050304';

// The wave runs in from the right, up the wall on the left and over. These are its innermost and outermost lines.
const INNER = [[276, 78], [214, 79], [156, 85], [108, 86], [78, 76], [64, 56], [70, 37], [92, 27], [114, 31], [129, 45]];
const OUTER = [[276, 134], [214, 134], [140, 134], [60, 130], [-4, 112], [-26, 64], [4, 20], [54, 1], [104, 5], [133, 43]];

export default (w, h) => {
  const p = new Pic(w, h, bands([night[0], night[1], night[1], night[2], night[3]], (x, y) => y / 84, { soft: 0.6 }));
  stars(p, 90, [shade, pale, red[3]], 5);
  // The eclipse: a ring of fire round a black moon.
  p.oval(212, 33, 27, 27, (x, y) => ((x + y) % 2 ? night[3] : null)).oval(212, 33, 23, 23, red[1]).oval(212, 33, 20, 20, red[3]).oval(212, 33, 18, 18, red[6]).oval(211, 32, 17, 17, pale).oval(213, 34, 16, 16, black);
  for (const [x, y, n] of [[214, 12, 1], [232, 24, 0], [196, 48, 1]]) p.curve([[x, y], [x + 3 - n * 6, y - 5], [x + 6 - n * 4, y - 3], [x + 7 - n * 2, y + 1]], red[5]);
  // A galaxy, small with distance, inside the curl.
  for (let i = 0; i < 26; i++) for (const s of [0, Math.PI]) { const a = i * 0.24 + s, r = 1 + i * 0.42; p.dot(94 + r * 1.3 * Math.cos(a), 52 + r * 0.6 * Math.sin(a) - r * 0.35 * Math.cos(a), i < 8 ? pale : i < 17 ? red[6] : red[4]); }
  p.rect(93, 51, 3, 2, pale);

  // The wave, line after line from the outside in, each with a ripple of its own.
  const N = 15, tone = [2, 1, 3, 2, 4, 3, 5, 4, 5, 6, 5, 4, 3, 2, 1];
  const at = (k) => smooth(INNER.map(([x, y], i) => { const t = 1 - k / N, [u, v] = OUTER[i], wob = Math.sin(i * 1.9 + k * 0.8) * 2.2 * Math.sin((k / N) * Math.PI); return [x + (u - x) * t + (i > 3 && i < 8 ? wob : 0), y + (v - y) * t + (i < 5 ? wob : 0)]; }), false, 12);
  for (let k = 0; k < N; k++) { const a = at(k), b = at(k + 1); p.poly([...a, ...b.slice().reverse()], red[tone[k]]); p.line(b, red[Math.max(0, tone[k] - 1)]); }
  p.line(at(0), red[6]);
  // Stars that got caught up in it, and the crest coming apart into sparks.
  for (const [k, j] of [[2, 58], [4, 70], [6, 40], [8, 52], [9, 76], [5, 90], [3, 30], [10, 20], [11, 64], [7, 12], [12, 86], [6, 100]]) { const [x, y] = at(k + 0.5)[j]; p.rect(Math.round(x), Math.round(y), 2, 1, k % 3 ? red[7] : pale); }
  for (let i = 0; i < 34; i++) { const t = hash(i, 1, 9, 2), x = 112 + t * 34 + hash(i, 2, 9, 2) * 8, y = 14 + t * 34 + (hash(i, 3, 9, 2) - 0.35) * 16; p.rect(Math.round(x), Math.round(y), i % 4 ? 1 : 2, i % 4 ? 1 : 2, i % 3 ? red[6] : pale); }
  part(p, (l) => l.line(at(4).slice(-22), pale, [1, 2, 3]).line(at(8).slice(-14), red[7], [1, 2]));

  // The board and the line it draws.
  p.curve([[70, 78], [92, 86], [116, 85], [134, 80]], pale, [1, 1, 2, 3]).curve([[82, 88], [104, 91], [126, 87], [140, 82]], red[7], [1, 2]);
  part(p, (l) => l.poly([[126, 80], [132, 77], [162, 71], [172, 66], [175, 66], [170, 73], [160, 77], [134, 83]], black).line([[130, 80], [162, 74], [172, 68]], red[5], 2).line([[130, 78], [160, 72]], shade), pale);
  // The rider: far arm, pack, legs, body, near arm, helmet.
  const suit = (l) => l.rim(() => '#ffffff', () => shade);
  part(p, (l) => suit(l.line([[155, 50], [165, 47], [173, 41]], pale, [6, 5, 4])).oval(174, 40, 2, 2, red[5]), ink);
  part(p, (l) => l.poly([[138, 43], [146, 40], [149, 55], [141, 58]], shade).rim(() => pale, () => dusk).rect(141, 47, 4, 2, red[5]), ink);
  part(p, (l) => suit(l.line([[149, 60], [160, 62], [157, 70]], pale, [9, 8, 6])).rect(154, 69, 8, 4, red[5]), ink);
  part(p, (l) => suit(l.line([[147, 60], [138, 66], [140, 75]], pale, [9, 8, 6])).rect(136, 74, 8, 4, red[5]), ink);
  part(p, (l) => suit(l.poly([[145, 43], [156, 42], [159, 50], [155, 63], [144, 64], [143, 54]], pale)).line([[144, 59], [156, 58]], red[5], 2).rect(150, 48, 5, 4, dusk).rect(151, 49, 1, 1, amber).rect(153, 49, 1, 1, red[6]), ink);
  part(p, (l) => suit(l.line([[147, 48], [137, 51], [127, 44]], pale, [7, 6, 4])).oval(126, 43, 2, 2, red[5]), ink);
  part(p, (l) => suit(l.oval(154, 35, 8, 8, pale)).oval(157, 35, 5, 5, black).oval(157, 35, 4, 4, '#3a1218').poly([[155, 32], [159, 32], [156, 36], [154, 36]], amber).rect(159, 37, 2, 1, red[5]).rect(146, 33, 2, 5, red[5]), ink);

  // The fin. It keeps its distance.
  p.line([[180, 84], [204, 83]], red[7]).line([[186, 86], [200, 86]], red[6]);
  part(p, (l) => l.poly([[186, 83], [190, 75], [197, 70], [196, 77], [199, 83]], dusk).poly([[193, 83], [194, 76], [197, 71], [196, 77], [199, 83]], '#463d4b'), ink);
  // Somebody who is happy to watch.
  part(p, (l) => l.poly([[226, 79], [230, 77], [254, 77], [258, 79], [252, 82], [232, 82]], pale).rect(236, 77, 4, 5, red[4]).rect(246, 77, 2, 5, red[4]), ink);
  part(p, (l) => suit(l.rect(239, 66, 8, 11, pale).line([[240, 76], [233, 77]], pale, 4)).rect(247, 67, 3, 8, shade).line([[241, 69], [236, 70]], pale, 3), ink);
  part(p, (l) => suit(l.oval(242, 61, 5, 5, pale)).oval(240, 61, 3, 3, black).rect(239, 59, 2, 2, amber), ink);
  part(p, (l) => l.rect(232, 66, 4, 5, red[5]).rect(232, 66, 4, 1, red[7]).rect(234, 62, 1, 4, pale), ink);
  p.line([[222, 84], [262, 84]], red[7]);
  return p;
};
