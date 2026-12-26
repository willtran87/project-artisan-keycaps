// Our own: a yellow lorry taking a keyboard home at night, with the wrist rest on the trailer behind. A very wide load.
import { Pic, bands, mix, shades } from '../kit.mjs';
import { hills, part } from '../bits.mjs';

export const shows = 'A small yellow lorry carrying a very large keyboard along a night road, under stars like little plus signs.';

const ink = '#0f0f14', dark = ['#17171d', '#1e1e25', '#26262d', '#32323b', '#444450', '#5d5d69'], gold = shades('#e0b01c'), pale = shades('#d9dcd2'), mauve = shades('#a59c9f');

export default (w, h) => {
  const p = new Pic(w, h, bands([dark[0], dark[1], dark[2], dark[3]], (x, y) => y / 50, { soft: 0.6 }));
  // Stars: some of them are pluses, some crosses.
  for (const [x, y, k] of [[9, 7, 0], [28, 13, 1], [49, 6, 0], [66, 12, 1], [103, 20, 0]]) p.dots(k ? [[x, y], [x - 1, y - 1], [x + 1, y - 1], [x - 1, y + 1], [x + 1, y + 1]] : [[x, y], [x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]], mauve[4]);
  for (const [x, y] of [[4, 16], [18, 4], [20, 19], [38, 18], [39, 3], [58, 17], [60, 3], [72, 5], [101, 5], [97, 27], [76, 19]]) p.dot(x, y, dark[5]);
  p.oval(87, 12, 7, 7, pale[4]).oval(89, 13, 6, 6, pale[3]).oval(85, 9, 2, 2, pale[5]).rect(89, 14, 3, 2, pale[2]).rect(84, 13, 2, 2, pale[2]).rect(88, 9, 2, 1, pale[2]);
  hills(p, 36, 6, 24, dark[3], 3);
  hills(p, 42, 4, 18, dark[4], 5);
  for (const [x, y] of [[90, 38], [96, 40], [101, 38], [3, 40]]) p.rect(x, y, 2, 1, gold[4]);
  // The road.
  p.rect(0, 55, w, 14, dark[2]).rect(0, 55, w, 1, dark[5]).rect(0, 61, w, 8, dark[1]);
  for (let x = 2; x < w; x += 15) p.rect(x, 64, 8, 1, mauve[4]);

  // The light in front, then the trailer.
  p.poly([[100, 51], [108, 47], [108, 60], [100, 55]], (x, y) => (y > 48 && y < 58 ? mix(p.get(x, y), gold[6], 0.55) : null));
  part(p, (l) => l.rect(3, 51, 79, 3, gold[3]).rect(3, 51, 79, 1, gold[5]).rect(3, 54, 79, 2, dark[4]).rect(2, 50, 1, 5, '#c9443a'), ink);
  // The keyboard, stood up so that everybody can see it. A row is a list of [width, a pale or m mauve or y yellow or 0 for a gap, how many keys that is].
  part(p, (l) => {
    l.rect(3, 21, 77, 29, mauve[2]).rect(3, 21, 77, 1, mauve[5]).rect(3, 49, 77, 1, mauve[1]).rect(79, 21, 1, 29, mauve[1]);
    const rows = [[[1, 'y'], [1, 0], [4, 'a', 4], [0.5, 0], [4, 'm', 4], [0.5, 0], [4, 'a', 4], [0.25, 0], [3, 'm', 3]], [[13, 'a', 13], [2, 'm'], [0.25, 0], [3, 'm', 3]], [[1.5, 'm'], [12, 'a', 12], [1.5, 'm'], [0.25, 0], [3, 'm', 3]], [[1.75, 'm'], [11, 'a', 11], [2.25, 'y']], [[2.25, 'm'], [10, 'a', 10], [2.75, 'm'], [1.25, 0], [1, 'y']], [[3.75, 'm', 3], [6.25, 'a'], [5, 'm', 4], [0.25, 0], [3, 'y', 3]]];
    rows.forEach((row, j) => { let at = 0; const t = 23 + j * 4 + (j ? 1 : 0); l.rect(5, t - 1, 73, j ? 4 : 5, dark[0]); for (const [u, c, n = 1] of row) { if (c) for (let i = 0; i < n; i++) { const a = Math.round(5 + (at + (u / n) * i) * 4), b = Math.round(5 + (at + (u / n) * (i + 1)) * 4) - 1, k = { a: pale, m: mauve, y: gold }[c]; l.rect(a, t, b - a, 3, k[2]).rect(a, t, b - a, 2, k[4]).rect(a, t, b - a, 1, k[5]); } at += u; } });
    l.rect(5, 48, 73, 1, dark[0]);
  }, ink);
  // Two straps, and the wrist rest along the front of it.
  for (const x of [20, 61]) p.rect(x, 21, 2, 28, '#c9443a').rect(x, 21, 1, 28, '#e2695a');
  part(p, (l) => l.rect(4, 47, 75, 4, dark[3]).rect(4, 47, 75, 1, dark[5]).rect(4, 50, 75, 1, dark[1]), ink);

  // The lorry itself, which is doing its best.
  part(p, (l) => l.poly([[83, 34], [95, 34], [98, 43], [102, 45], [103, 56], [83, 56]], gold[4]).rim(() => gold[6], () => gold[2]).rect(83, 50, 20, 1, gold[2]).rect(83, 51, 20, 5, gold[3]), ink);
  part(p, (l) => l.poly([[87, 37], [94, 37], [96, 43], [87, 43]], '#8fb3bd').rect(87, 37, 1, 6, pale[5]).rect(90, 38, 4, 1, '#c9443a').rect(91, 39, 3, 2, '#d9a98c').rect(90, 41, 4, 2, dark[4]), ink);
  part(p, (l) => l.rect(87, 31, 5, 2, '#f08a3c').rect(87, 31, 2, 1, '#ffd08a'), ink);
  p.rect(88, 46, 4, 1, ink).rect(100, 47, 3, 3, pale[6]).rect(101, 53, 4, 3, dark[4]);
  for (const x of [11, 20, 29, 74, 95]) part(p, (l) => l.oval(x, 57, 4, 4, dark[2]).oval(x, 57, 2, 2, mauve[4]).dot(x, 57, dark[1]).dots([[x - 3, 55], [x - 2, 54]], dark[5]), ink);
  return p;
};
