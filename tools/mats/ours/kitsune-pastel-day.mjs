// Our own: a mother fox asleep under the wisteria, and three kits who are not.
import { Pic, bands, hash, mix, shades, smooth } from '../kit.mjs';
import { hills, part, petals } from '../bits.mjs';

export const shows = 'A white fox asleep under wisteria, three kits playing with a paper ball, and stone lanterns in the grass.';

const lilac = '#e3c4e0', ink = '#353853', red = '#d9404f', white = '#edeef3', shade = '#c9c6de', deep = '#a9a5cc', purple = shades('#726faa'), grass = shades('#a894c8'), stone = shades('#8f8db0'), blush = '#eaa3b5';

/** A fox kit. Letters: w white, s shade, r red, i a line, b blush. */
const SIT = `
..i.....i......
.iri...iri.....
.irwi.iwri.....
.iwwwiwwwi.....
iwwwwwwwwwi....
iwiwwwwwiwi....
iwwwwwwwwwi....
.iwwwiwwwi..ii.
..iiwwwiiiiirri
...iwwwwwwi.iwri
..iwwwwwwwwiiwwi
..iwwwwwwwwiwwwi
..iwwiwwwwswwwsi
..iwwiwwwwswwsi.
..iwwiwwsssssi..
..iiiiiiiiiii...`;
const LEAP = `
...........i...i..
..........iri.iri.
..........irwiwri.
.ii......iwwwwwwwi
irri.....iwwiwwiwi
iwwri....iwwwwwwwi
iwwwwiiiiiiwwwiwi.
.iwwwwwwwwwwwwii..
..iiswwwwwwwwwi...
....iswwwwwwwswi..
...iwsiiiisswwiwi.
..iwsi.....iswiiwi
..iii.......iwi.i.
.............i....`;
const key = { w: white, s: shade, r: red, i: ink, b: blush };

export default (w, h) => {
  const p = new Pic(w, h, bands(['#f3dfe9', '#ecd3e5', lilac, '#d6b9dd'], (x, y) => y / 74, { soft: 0.6 }));
  // A pale sun of petals, then hills.
  p.oval(146, 36, 23, 23, '#f7e9ee');
  hills(p, 58, 12, 44, '#cbb2da', 3);
  hills(p, 66, 9, 34, '#b9a4d2', 8);
  // The meadow, lighter where the path is.
  hills(p, 76, 5, 60, (x, y, top) => (y === top ? grass[6] : bands([grass[5], grass[4], grass[4], grass[3]], (a, b) => (b - 74) / 40, { soft: 0.6 })(x, y)), 5);
  for (let i = 0; i < 95; i++) { const x = Math.floor(hash(i, 1, 1, 1) * w), y = 80 + Math.floor(hash(i, 2, 1, 1) * 33); p.dots([[x, y], [x + 1, y - 2], [x + 1, y - 1], [x + 3, y - 1], [x + 3, y]], i % 3 ? grass[2] : grass[6]); }

  // Two stone lanterns with a light in them.
  const lantern = (x, y, k) => part(p, (l) => {
    l.rect(x - 2 * k, y - 16 * k, 4 * k, 15 * k, stone[4]).rect(x, y - 16 * k, 2 * k, 15 * k, stone[3]).rect(x - 5 * k, y - 2 * k, 10 * k, 3 * k, stone[3]).rect(x - 5 * k, y - 18 * k, 10 * k, 2 * k, stone[5]);
    l.rect(x - 4 * k, y - 25 * k, 8 * k, 7 * k, stone[3]).rect(x - 2 * k, y - 24 * k, 4 * k, 5 * k, '#ffe6b0');
    l.poly([[x - 8 * k, y - 25 * k], [x - 4 * k, y - 30 * k], [x + 4 * k, y - 30 * k], [x + 8 * k, y - 25 * k]], (u) => (u > x + k ? stone[3] : stone[5])).rect(x - k, y - 33 * k, 2 * k, 3 * k, stone[4]);
  }, ink);
  lantern(134, 82, 1);
  lantern(242, 94, 1.5);

  // The wisteria: a trunk on the left, a branch along the top, and flowers hanging off it.
  part(p, (l) => l.line(smooth([[6, 118], [10, 88], [3, 60], [12, 34], [30, 14], [62, 8], [104, 12], [146, 4], [190, 9], [232, 3], [262, 6]]), purple[1], [15, 12, 9, 7, 5, 4, 3, 2]), ink);
  p.line(smooth([[3, 112], [6, 88], [0, 62], [8, 36]]), purple[3], 2);
  for (let i = 0; i < 34; i++) {
    const x = 14 + i * 7.4 + hash(i, 3, 1, 1) * 4, y = 5 + 4 * Math.sin(i * 0.7), long = 11 + Math.round(hash(i, 4, 1, 1) * 17) + (i < 7 ? 8 : 0), near = i % 3 !== 1, c = near ? [purple[2], purple[4], purple[5], '#c9b6ea'] : [purple[3], purple[5], '#c9b6ea', '#e2d2f2'];
    const l = p.layer();
    for (let j = 0; j < long; j += 2) { const r = 3.6 * (1 - j / long) + 0.7; l.oval(x + Math.sin(j / 5 + i) * 0.8, y + j, r, 1.6, c[1]); }
    l.each((v, a, b) => (a > x + 1 ? c[0] : (a + b * 2 + i) % 5 === 0 ? c[3] : (a + b) % 3 === 0 ? c[2] : v));
    p.put(l);
  }
  for (let i = 0; i < 40; i++) { const x = hash(i, 5, 1, 1) * w, y = 1 + hash(i, 6, 1, 1) * 7; p.oval(x, y, 3, 1.6, i % 2 ? '#8fa7a0' : '#6f8d8c'); }

  // The sleeping fox: her back, her tail round in front, her head on it.
  p.oval(66, 104, 50, 6, grass[2]);
  const fox = part(p, (l) => l.blob([[24, 98], [23, 84], [34, 70], [54, 62], [76, 62], [95, 71], [106, 86], [108, 98], [98, 105], [40, 106]], white), ink);
  fox.each((c, x, y) => (c === ink ? c : y > 94 + 4 * Math.sin(x / 9) ? deep : x > 84 + (y - 60) * 0.35 || y > 86 + 5 * Math.sin(x / 7) ? shade : c));
  p.put(fox);
  p.curve([[88, 74], [80, 82], [79, 93]], deep).curve([[89, 75], [81, 83], [80, 93]], ink);
  for (const [x, y] of [[46, 71], [54, 68], [62, 70], [58, 76], [68, 74], [74, 69]]) p.line([[x, y], [x + 3, y + 1]], shade);
  const tail = part(p, (l) => l.blob([[104, 86], [115, 92], [112, 104], [94, 110], [70, 111], [50, 109], [40, 103], [48, 98], [66, 100], [88, 98], [98, 92]], white), ink);
  tail.each((c, x, y) => (c === ink ? c : x < 57 + Math.abs(y - 104) * 0.8 ? red : y > 105 ? shade : c));
  p.put(tail);
  const head = part(p, (l) => {
    l.poly([[28, 84], [27, 70], [36, 78]], white).poly([[48, 78], [56, 69], [57, 84]], white);
    l.blob([[27, 88], [32, 78], [43, 75], [54, 78], [59, 88], [54, 95], [47, 98], [43, 103], [38, 98], [31, 95]], white);
  }, ink);
  head.each((c, x, y) => (c === ink ? c : y > 95 ? shade : c));
  p.put(head).poly([[29, 82], [29, 74], [33, 79]], red).poly([[51, 78], [55, 73], [55, 81]], red);
  p.curve([[32, 88], [35, 90], [39, 88]], ink).curve([[47, 88], [51, 90], [54, 88]], ink).rect(42, 97, 3, 2, ink).oval(33, 93, 2, 1, blush).oval(52, 93, 2, 1, blush);
  p.poly([[43, 78], [45, 82], [43, 85], [41, 82]], red);

  // The kits and their ball.
  p.oval(161, 106, 9, 2, grass[2]).stamp(152, 90, SIT, key);
  p.oval(207, 109, 11, 2, grass[2]).stamp(198, 88, LEAP, key, { flip: true });
  p.oval(228, 104, 8, 2, grass[2]).stamp(219, 88, SIT, key, { flip: true });
  p.oval(185, 107, 7, 2, grass[2]);
  part(p, (l) => l.oval(185, 99, 7, 7, white).each((c, x, y) => { const t = (x - 185) / Math.sqrt(Math.max(1, 52 - (y - 99) ** 2)); return t < -0.62 || (t > -0.2 && t < 0.24) ? red : t > 0.66 ? purple[4] : c; }).rect(183, 92, 5, 1, ink), ink);
  petals(p, 46, ['#c9b6ea', '#f7e9ee', purple[5]], 4, (x, y) => y > 28 && !fox.has(x, y) && !tail.has(x, y) && !head.has(x, y));
  return p;
};
