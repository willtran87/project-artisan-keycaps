// Our own: a castle made of boxes, the kittens who hold it, and a dragon who would rather lie down.
import { Pic, bands, hash, mix, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A fat orange tom dressed up as a dragon, dozing before a cardboard castle that is held by kittens.';

const pink = '#f2c6dc', rose = '#d69eaa', orange = '#e68863', brown = '#773b24', ink = '#3d1c14', stripe = '#c9653f', cream = '#fdeadb', kraft = ['#8d5636', '#ad7650', '#cd9a6c', '#deb283', '#ecca9f'], nose = '#e8899a', green = '#a9cc7c', grey = '#9a8f9b', coal = '#4b3a40', paper = '#fff6f3', yellow = '#f3cf73';
const dim = { [orange]: '#d17650', [stripe]: '#b45635', [cream]: '#e9cdbb', [grey]: '#7f7481', [coal]: '#3a2c32', [paper]: '#ecd5da' };

/** A piece of cat: a shape, its markings, the shade along its foot, and a line round it. */
function fur(p, draw, marks, dx = 2, dy = 4) {
  const l = p.layer(), q = p.layer(); draw(l); marks?.(q);
  l.put(q, 0, 0, { only: (x, y) => l.has(x, y) });
  const was = l.layer().put(l);
  l.each((c, x, y) => (was.has(x + dx, y + dy) ? c : dim[c] ?? c)).outline(ink);
  p.put(l); return l;
}
/** A head from the front. `eyes` is a colour, or null when they are shut. */
function head(p, x, y, r, coat, eyes, marks) {
  const T = (u, v) => [x + r * u, y + r * v];
  fur(p, (l) => l.poly([T(-1, 0), T(-0.84, -1.16), T(-0.2, -0.66)], coat).poly([T(1, 0), T(0.84, -1.16), T(0.2, -0.66)], coat).blob([T(0, -0.72), T(-0.6, -0.62), T(-1.04, 0.02), T(-0.94, 0.52), T(-0.45, 0.8), T(0, 0.84), T(0.45, 0.8), T(0.94, 0.52), T(1.04, 0.02), T(0.6, -0.62)], coat), (q) => marks?.(q, T), r > 14 ? 2 : 1, r > 14 ? 4 : 2);
  for (const s of [-1, 1]) {
    p.poly([T(s * 0.82, -0.44), T(s * 0.76, -0.9), T(s * 0.42, -0.62)], nose);
    const [a, b] = T(s * 0.45, 0.06).map(Math.round);
    if (!eyes) p.curve([[a - r * 0.2, b], [a, b + r * 0.12], [a + r * 0.2, b]], ink, r > 14 ? 2 : 1);
    else p.rect(a - 1, b - 2, 3, 4, eyes).rect(a, b - 2, 1, 4, ink).rect(a - 1, b - 3, 3, 1, ink);
    if (r > 14) p.line([T(s * 0.76, 0.4), T(s * 1.36, 0.32)], cream).line([T(s * 0.76, 0.52), T(s * 1.3, 0.64)], cream);
  }
  const [a, b] = T(0, 0.32).map(Math.round);
  if (r > 14) p.rect(a - 2, b, 5, 2, nose).rect(a - 1, b + 2, 3, 1, nose).dots([[a, b + 3], [a - 1, b + 4], [a - 2, b + 4], [a - 3, b + 3], [a + 1, b + 4], [a + 2, b + 4], [a + 3, b + 3]], ink); else p.rect(a - 1, b, 2, 1, nose).dots([[a - 2, b + 2], [a - 1, b + 1], [a, b + 1], [a + 1, b + 2]], ink);
}

export default (w, h) => {
  // The nursery: a pink wall with a paper sky hung on threads, and boards.
  const p = new Pic(w, h, (x) => (x % 26 < 13 ? pink : '#f5d0e2'));
  p.rect(0, 84, w, 31, rose).rect(0, 82, w, 3, paper).rect(0, 85, w, 1, '#b87f8d');
  for (let j = 0; j < 4; j++) { const y = 91 + j * 7; p.rect(0, y, w, 1, '#c48b99'); for (let i = 0; i < 6; i++) p.rect(((i * 53 + j * 29) % 270), y - 6, 1, 6, '#c48b99'); }
  const cloud = (x, y, k) => { p.rect(x, 0, 1, y, rose); fur(p, (l) => l.oval(x - 8 * k, y + 5 * k, 6 * k, 4 * k, paper).oval(x, y + 3 * k, 7 * k, 5 * k, paper).oval(x + 9 * k, y + 5 * k, 6 * k, 4 * k, paper).rect(x - 8 * k, y + 5 * k, 17 * k, 5 * k, paper), null, 1, 2); };
  cloud(24, 12, 1); cloud(122, 8, 1.1); cloud(202, 6, 0.9);
  p.rect(76, 0, 1, 12, rose); part(p, (l) => { for (let i = 0; i < 10; i++) { const a = (i / 10) * 2 * Math.PI; l.poly([[76 + 14 * Math.cos(a), 20 + 14 * Math.sin(a)], [76 + 8 * Math.cos(a + 0.35), 20 + 8 * Math.sin(a + 0.35)], [76 + 8 * Math.cos(a - 0.35), 20 + 8 * Math.sin(a - 0.35)]], orange); } l.oval(76, 20, 8, 8, yellow); }, ink);

  // The castle: a wall between two towers, all of it once full of something else.
  const box = (x, y, n, m) => part(p, (l) => l.rect(x, y, n, m, kraft[3]).rect(x + n - 5, y, 5, m, kraft[1]).rect(x, y, n, 1, kraft[4]).rect(x, y, 1, m, kraft[4]), ink);
  const teeth = (x, y, n) => { for (let i = 0; i < n; i++) part(p, (l) => l.rect(x + i * 10, y, 6, 8, kraft[3]).rect(x + i * 10, y, 6, 1, kraft[4]).rect(x + i * 10 + 5, y, 1, 8, kraft[1]), ink); };
  p.rect(150, 104, 106, 4, '#b87f8d');
  teeth(184, 47, 4); box(176, 54, 50, 50);
  // One kitten looks over the wall.
  teeth(148, 27, 4); box(148, 34, 36, 70); teeth(220, 33, 4); box(220, 40, 36, 64);
  for (const [x, y, m] of [[164, 34, 70], [236, 40, 64]]) p.rect(x, y, 5, m, kraft[4]).rect(x, y, 1, m, kraft[2]).rect(x + 4, y, 1, m, kraft[2]);
  p.line([[148, 70], [183, 70]], kraft[1]).line([[220, 74], [255, 74]], kraft[1]).line([[184, 66], [219, 66]], kraft[2]);
  // The gate, and its bridge let down on two strings.
  part(p, (l) => l.rect(190, 78, 24, 26, ink).oval(202, 78, 12, 9, ink), brown);
  part(p, (l) => l.poly([[190, 104], [214, 104], [218, 112], [186, 112]], kraft[2]).line([[190, 107], [215, 107]], kraft[1]), ink);
  p.line([[189, 84], [186, 110]], paper).line([[215, 84], [218, 110]], paper);
  // Windows, and who is in them.
  for (const [x, y] of [[156, 46], [228, 52]]) part(p, (l) => l.rect(x, y + 4, 20, 17, ink).oval(x + 9.5, y + 5, 9.5, 6, ink), brown);
  head(p, 166, 58, 8, grey, yellow, (q, T) => q.oval(...T(0, 0.6), 4, 3, paper));
  head(p, 238, 64, 8, coal, yellow);
  head(p, 202, 94, 9, paper, green, (q, T) => q.oval(...T(-0.7, -0.6), 6, 6, orange).oval(...T(0.8, -0.5), 6, 5, coal));
  // A flag with a fish on it, and the look-out on the other tower.
  part(p, (l) => l.rect(150, 6, 2, 28, brown).poly([[152, 6], [174, 9], [168, 14], [174, 20], [152, 19]], orange), ink);
  p.oval(159, 13, 3, 2, cream).poly([[162, 13], [165, 11], [165, 15]], cream);
  fur(p, (l) => l.blob([[230, 30], [228, 40], [248, 40], [246, 30], [238, 25]], cream), null, 1, 2);
  head(p, 238, 22, 10, cream, '#5f97ad', (q, T) => { for (const s of [-1, 0, 1]) q.line([T(s * 0.3, -0.8), T(s * 0.25, -0.35)], kraft[2]); });
  teeth(220, 33, 4);

  // The dragon: tail with a card arrow on it, card spikes, a very large body.
  p.oval(62, 107, 60, 5, '#b87f8d');
  for (const [x, y, k] of [[14, 60, 0.8], [25, 47, 1], [40, 38, 1.15], [57, 35, 1]]) part(p, (l) => l.poly([[x - 8 * k, y + 9], [x - 2 * k, y - 9 * k], [x + 9 * k, y + 7]], kraft[3]).poly([[x - 2 * k, y - 9 * k], [x + 9 * k, y + 7], [x + 2 * k, y + 8]], kraft[1]), ink);
  const bars = (list) => (q) => { for (const [x, y, u, v, n = 5] of list) q.curve([[x, y], [(x + u) / 2 + 3, (y + v) / 2], [u, v]], stripe, [n, 1.5]); };
  fur(p, (l) => l.blob([[8, 84], [14, 62], [32, 46], [56, 41], [84, 46], [104, 62], [112, 84], [110, 103], [90, 108], [30, 108], [10, 102]], orange), bars([[20, 52, 28, 72], [34, 42, 42, 62, 6], [50, 38, 56, 58, 6], [12, 70, 20, 84], [6, 86, 16, 96]]), 3, 7);
  fur(p, (l) => l.oval(76, 105, 11, 5, orange).oval(101, 105, 11, 5, orange), (q) => q.oval(82, 107, 9, 5, cream).oval(107, 107, 9, 5, cream), 1, 2);
  fur(p, (l) => l.curve([[16, 100], [30, 108], [50, 108], [60, 101], [58, 92]], orange, [10, 9, 8, 7, 5]), (q) => { for (const x of [24, 34, 44]) q.rect(x, 98, 5, 16, stripe); }, 1, 2);
  part(p, (l) => l.poly([[57, 80], [66, 92], [58, 91], [50, 93]], kraft[4]).poly([[57, 80], [66, 92], [58, 91]], kraft[2]), ink);
  head(p, 88, 73, 25, orange, null, (q, T) => { q.oval(...T(0, 0.56), 13, 9, cream); for (const s of [-1, 0, 1]) q.line([T(s * 0.26, -0.85), T(s * 0.2, -0.4)], stripe, 3); for (const s of [-1, 1]) q.line([T(s * 1.1, 0.02), T(s * 0.74, 0.08)], stripe, 3).line([T(s * 1.1, 0.3), T(s * 0.78, 0.3)], stripe, 3); });
  // Its horns are card as well, on a string under the chin.
  for (const s of [-1, 1]) part(p, (l) => l.poly([[88 + s * 5, 56], [88 + s * 11, 40], [88 + s * 12, 56]], kraft[4]).line([[88 + s * 7, 52], [88 + s * 12, 52]], kraft[1]), ink);

  // The knight, with a pencil and a jam lid.
  p.oval(134, 108, 11, 2, '#b87f8d');
  fur(p, (l) => l.curve([[142, 102], [150, 98], [150, 88]], coal, [5, 4, 3]));
  fur(p, (l) => l.blob([[134, 88], [127, 98], [126, 107], [143, 107], [142, 98]], coal), (q) => q.oval(131, 100, 4, 6, paper), 1, 2);
  part(p, (l) => l.line([[121, 102], [110, 84]], yellow, 3).line([[110, 84], [109, 82]], cream, 3).line([[121, 102], [123, 105]], nose, 3), ink);
  head(p, 134, 84, 10, coal, green, (q, T) => q.poly([T(0, -0.3), T(-0.6, 0.6), T(0, 1), T(0.6, 0.6)], paper));
  part(p, (l) => l.oval(129, 101, 6, 6, '#c8ccd0').oval(129, 101, 4, 4, paper).rect(128, 99, 3, 5, orange).rect(127, 100, 5, 2, orange), ink);
  return p;
};
