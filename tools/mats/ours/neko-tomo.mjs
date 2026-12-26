// Our own: two friends on a roof at dusk, and a third who is taking the wires home.
import { Pic, bands, hash, mix, shades } from '../kit.mjs';
import { part, stars } from '../bits.mjs';

export const shows = 'Two cats on a tiled roof at dusk with their tails together, and a third walking home along a wire.';

const mauve = '#d7a7cf', plum = '#af79ad', haze = '#f1c8ff', night = '#545297', red = '#d8486e', ink = '#231f45', cream = '#fbeef6', tile = shades('#6a5a9f'), moon = '#fff3e6', warm = '#ffd98f', coal = shades('#4a4080');

/** A cat's shape with patches, a shaded right side and a line round it. */
function fur(p, draw, marks, dim, dx = 3, dy = 2) {
  const l = p.layer(), q = p.layer(); draw(l); marks?.(q);
  l.put(q, 0, 0, { only: (x, y) => l.has(x, y) });
  const was = l.layer().put(l);
  l.each((c, x, y) => (was.has(x + dx, y + dy) ? c : dim[c] ?? c)).outline(ink);
  p.put(l); return l;
}
/** A cat that sits with its back to us. `lean` tips its head to one side. */
function back(p, x, y, base, marks, dim, lean) {
  fur(p, (l) => l.blob([[x, y - 44], [x - 9, y - 36], [x - 15, y - 18], [x - 17, y - 5], [x - 12, y], [x + 12, y], [x + 17, y - 5], [x + 15, y - 18], [x + 9, y - 36]], base), marks, dim);
  const a = x + lean, b = y - 45, t = lean * 0.35;
  fur(p, (l) => l.poly([[a - 13, b + 2 - t], [a - 11 + t, b - 18 - t], [a - 3, b - 8]], base).poly([[a + 13, b + 2 + t], [a + 11 + t, b - 18 + t], [a + 3, b - 8]], base).blob([[a, b - 10], [a - 9, b - 8 - t / 2], [a - 15, b + 1 - t], [a - 12, b + 8], [a, b + 11], [a + 12, b + 8], [a + 15, b + 1 + t], [a + 9, b - 8 + t / 2]], base), marks, dim);
}

export default (w, h) => {
  const p = new Pic(w, h, bands(['#5d58a0', '#7d68ac', '#9a74b0', plum, '#c48fc1', mauve, '#e4b4e0', haze], (x, y) => y / 82, { soft: 0.6 }));
  stars(p, 46, [cream, moon, mauve], 5, (x, y) => y < 34 && Math.hypot(x - 78, y - 42) > 40);
  p.oval(78, 42, 34, 34, '#f0c9e4').oval(78, 42, 31, 31, moon);
  for (const [x, y, a, b] of [[62, 30, 6, 4], [92, 26, 4, 3], [97, 52, 5, 4], [58, 56, 3, 2]]) p.oval(x, y, a, b, '#f8dfe0');
  for (const [x, y, n] of [[8, 38, 34], [18, 41, 40], [112, 50, 44], [120, 53, 26], [196, 58, 54], [214, 61, 46]]) p.rect(x, y, n, 2, cream);

  // The town below, two rows of roofs deep, with its first lamps on.
  const far = '#9a78b8', mid = '#6f5fa5';
  for (let i = 0, x = -4; x < w; i++) { const n = 13 + Math.floor(hash(i, 1, 4, 2) * 15), y = 66 + Math.floor(hash(i, 2, 4, 2) * 9); p.poly([[x - 2, y], [x + 4, y - 5], [x + n - 4, y - 5], [x + n + 2, y]], '#8a6cb0').rect(x, y, n, 40, far); for (let k = 3; k < n - 3; k += 5) if (hash(i, k, 4, 2) > 0.45) p.rect(x + k, y + 4, 2, 3, '#f3d3c9'); x += n + 1; }
  for (let i = 0, x = -8; x < w; i++) { const n = 24 + Math.floor(hash(i, 1, 9, 2) * 18), y = 76 + Math.floor(hash(i, 2, 9, 2) * 10); p.poly([[x - 4, y], [x + 7, y - 9], [x + n - 7, y - 9], [x + n + 4, y]], night).rect(x - 4, y, n + 8, 1, tile[5]).rect(x, y + 1, n, 40, mid); for (let k = 5; k < n - 5; k += 8) if (hash(i, k, 9, 2) > 0.3) p.rect(x + k, y + 4, 4, 5, warm).rect(x + k + 2, y + 4, 1, 5, mid); x += n + 3; }

  // Two poles, their wires, and the cat on the top one.
  const wire = (x) => 40 + 7 * Math.sin((Math.PI * (x - 148)) / 94);
  for (const x of [148, 242]) part(p, (l) => l.rect(x, 26, 4, 90, tile[2]).rect(x, 26, 1, 90, tile[4]).rect(x - 9, 38, 22, 3, tile[3]).rect(x - 7, 50, 18, 2, tile[3]).rect(x - 8, 35, 2, 3, cream).rect(x + 10, 35, 2, 3, cream), ink);
  part(p, (l) => l.rect(154, 55, 8, 13, tile[4]).rect(154, 55, 2, 13, tile[5]).rect(152, 58, 2, 2, ink), ink);
  p.curve([[-6, -4], [60, 13], [104, 25], [141, 35]], ink).line([[254, 35], [262, 32]], ink);
  p.line(Array.from({ length: 86 }, (_, i) => [156 + i, wire(156 + i) - 4]), ink).line(Array.from({ length: 80 }, (_, i) => [160 + i, wire(160 + i) + 11]), ink);
  const X = 198, Y = Math.round(wire(198)) - 5;
  for (const [a, b] of [[-12, 1], [9, 2]]) p.line([[X + a, Y - 10], [X + a + b, Y]], ink, 4);
  fur(p, (l) => {
    l.curve([[X - 15, Y - 14], [X - 23, Y - 20], [X - 23, Y - 29], [X - 28, Y - 34]], coal[3], [4, 4, 3]);
    l.blob([[X - 18, Y - 15], [X - 8, Y - 17], [X + 6, Y - 16], [X + 14, Y - 14], [X + 13, Y - 6], [X, Y - 6], [X - 14, Y - 5]], coal[3]);
    for (const [a, b] of [[-15, -4], [11, 5]]) l.curve([[X + a, Y - 10], [X + a + b * 0.3, Y - 4], [X + a + b, Y - 1]], coal[3], [6, 4, 3]);
    l.poly([[X + 13, Y - 21], [X + 13, Y - 30], [X + 20, Y - 25]], coal[3]).poly([[X + 20, Y - 25], [X + 26, Y - 30], [X + 27, Y - 20]], coal[3]).oval(X + 20, Y - 18, 8, 7, coal[3]);
  }, null, { [coal[3]]: coal[2] });
  p.rect(X + 19, Y - 19, 2, 2, warm).rect(X + 25, Y - 19, 2, 2, warm).dot(X + 23, Y - 16, mauve).line([[X + 12, Y - 12], [X + 16, Y - 10]], red, 2);

  // Our own roof: round tiles in rows, and a ridge along the top with a cap at its end.
  for (let j = 0; j < 3; j++) for (let i = -1; i < 25; i++) { const x = i * 11 + (j % 2) * 5, y = 98 + j * 8; p.rect(x, y - 4, 11, 12, tile[2]).rect(x, y - 4, 1, 12, tile[0]); }
  for (let j = 2; j >= 0; j--) for (let i = -1; i < 25; i++) { const x = i * 11 + (j % 2) * 5, y = 98 + j * 8; p.oval(x + 5.5, y, 5, 5, ink).oval(x + 5.5, y - 1, 5, 5, tile[3]).rect(x + 1, y - 5, 10, 4, tile[3]).line([[x + 2, y - 4], [x + 2, y], [x + 4, y + 2]], tile[5]).line([[x + 9, y - 4], [x + 9, y]], tile[2]); }
  part(p, (l) => { l.rect(-2, 88, w + 4, 6, tile[3]).rect(-2, 88, w + 4, 1, tile[6]).rect(-2, 92, w + 4, 2, tile[2]); for (let x = 9; x < w; x += 18) l.rect(x, 88, 1, 6, ink).rect(x + 1, 89, 1, 5, tile[5]); }, ink);
  // Somebody's radish leaves in a pot, and a paper lantern that has been hung out.
  part(p, (l) => l.rect(12, 78, 17, 9, red).rect(12, 78, 17, 2, '#f08a9c').rect(24, 80, 5, 7, '#a83460'), ink);
  for (const [a, b, n] of [[15, 7, 8], [18, 15, 14], [22, 25, 13], [25, 33, 7]]) part(p, (l) => l.line([[a, 77], [b, 77 - n]], '#6fa39a', [2, 5, 2]), ink);

  // The two friends.
  const dimLight = { [cream]: '#d9bfdc', [plum]: '#8f5f98', [night]: '#443f86' }, dark = { [coal[3]]: coal[2], [cream]: mauve };
  back(p, 62, 89, cream, (q) => q.blob([[60, 44], [82, 44], [86, 62], [72, 66], [62, 58]], night).oval(50, 76, 10, 8, night).rect(40, 24, 16, 14, night), dimLight, 3);
  back(p, 96, 89, coal[3], null, dark, -3);
  p.line([[53, 54], [62, 57], [73, 54]], red, 2).line([[84, 54], [94, 57], [105, 54]], red, 2).rect(61, 57, 3, 3, warm).rect(93, 57, 3, 3, warm);
  fur(p, (l) => l.curve([[67, 86], [74, 91], [85, 98], [93, 104], [90, 110], [83, 109]], cream, [8, 7, 6, 6, 5, 4]), (q) => q.rect(80, 105, 8, 9, night), dimLight, 1, 2);
  fur(p, (l) => l.curve([[92, 86], [85, 91], [74, 98], [66, 104], [68, 110], [75, 109]], coal[3], [8, 7, 6, 6, 5, 4]), (q) => q.rect(72, 105, 8, 9, cream), dark, 1, 2);
  return p;
};
