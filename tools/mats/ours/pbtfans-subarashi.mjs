// Our own: a claw machine full of soft toys, one of which is not a toy.
import { Pic, bands, hash, mix, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A grey and white cat sitting among the soft toys in a claw machine, while a friend works the buttons.';

const plum = shades('#7d6d90'), deep = '#3a3243', ink = '#241d2c', white = '#f0eeea', grey = '#8f8a99', shade = '#cfc9d2', lilac = '#c3aede', pink = '#e6a3bd', mint = '#a9d3c4', butter = '#f3dc9a', wall = shades('#6c5d80');
const dim = { [white]: shade, [grey]: '#746e80', [lilac]: '#a18bc2', [pink]: '#c5809c', [mint]: '#84b3a4', [butter]: '#d3b56e' };

/** Something soft: a shape, its markings, a shaded side and a line round it. */
function soft(p, draw, marks, dx = 2, dy = 3) {
  const l = p.layer(), q = p.layer(); draw(l); marks?.(q);
  l.put(q, 0, 0, { only: (x, y) => l.has(x, y) });
  const was = l.layer().put(l);
  l.each((c, x, y) => (was.has(x + dx, y + dy) ? c : dim[c] ?? c)).outline(ink);
  p.put(l); return l;
}
const eyes = (p, x, y, gap) => p.rect(x - gap, y, 2, 2, ink).rect(x + gap - 1, y, 2, 2, ink).dot(x, y + 2, ink).dot(x + 1, y + 2, ink);
const toys = {
  bunny: (p, x, y, c) => { soft(p, (l) => l.oval(x - 4, y - 14, 2.4, 8, c, -0.15).oval(x + 5, y - 14, 2.4, 8, c, 0.15).oval(x, y, 10, 9, c)); eyes(p, x, y - 1, 4); p.rect(x - 7, y + 2, 2, 1, pink).rect(x + 7, y + 2, 2, 1, pink); },
  bear: (p, x, y, c) => { soft(p, (l) => l.oval(x - 8, y - 8, 3.4, 3.4, c).oval(x + 8, y - 8, 3.4, 3.4, c).oval(x, y, 11, 10, c), (q) => q.oval(x + 0.5, y + 4, 5, 3.4, white)); eyes(p, x, y - 1, 5); p.rect(x, y + 2, 2, 1, ink); },
  star: (p, x, y, c) => { soft(p, (l) => l.poly(Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 6.5 : 13; return [x + r * Math.cos(a), y + r * Math.sin(a)]; }), c)); eyes(p, x, y - 1, 3); },
  ghost: (p, x, y, c) => { soft(p, (l) => l.oval(x, y - 3, 8, 9, c).rect(x - 8, y - 3, 17, 10, c).oval(x - 5, y + 7, 3, 2, c).oval(x + 1, y + 7, 2.4, 2, c).oval(x + 6, y + 7, 2.4, 2, c)); eyes(p, x, y - 4, 3); },
  shroom: (p, x, y, c) => { soft(p, (l) => l.rect(x - 5, y, 11, 9, white)); eyes(p, x, y + 3, 3); soft(p, (l) => l.blob([[x - 12, y + 1], [x - 8, y - 9], [x, y - 12], [x + 8, y - 9], [x + 12, y + 1]], c), (q) => q.oval(x - 4, y - 6, 2, 2, white).oval(x + 5, y - 4, 2.4, 2, white)); },
};

/** A cat's head from the front. `marks(q, T)` draws its patches, in lengths of its half width from its middle. */
function head(p, x, y, r, coat, marks, iris, sly) {
  const T = (u, v) => [x + r * u, y + r * v];
  soft(p, (l) => l.poly([T(-1, 0), T(-0.92, -1.2), T(-0.2, -0.66)], coat).poly([T(1, 0), T(0.92, -1.2), T(0.2, -0.66)], coat)
    .blob([T(0, -0.72), T(-0.6, -0.62), T(-1.02, 0), T(-0.88, 0.52), T(-0.42, 0.78), T(0, 0.82), T(0.42, 0.78), T(0.88, 0.52), T(1.02, 0), T(0.6, -0.62)], coat), (q) => marks(q, T));
  for (const s of [-1, 1]) {
    p.poly([T(s * 0.84, -0.42), T(s * 0.82, -0.92), T(s * 0.44, -0.6)], pink);
    const [ex, ey] = T(s * 0.44, 0.06).map(Math.round), k = Math.round(r * 0.2);
    p.oval(ex, ey, k, k, ink).oval(ex, ey, k - 1, k - 1, iris).rect(ex, ey - k + 1, 1, k * 2 - 1, ink).dot(ex - 1, ey - 1, white);
    if (sly) p.rect(ex - k, ey - k, k * 2 + 1, k, p.get(ex, ey - k - 2)).rect(ex - k - 1, ey - 1, k * 2 + 3, 1, ink);
    p.line([T(s * 0.7, 0.36), T(s * 1.36, 0.28)], shade).line([T(s * 0.7, 0.48), T(s * 1.3, 0.58)], shade);
  }
  const [nx, ny] = T(0, 0.32).map(Math.round);
  p.rect(nx - 1, ny, 3, 1, pink).dot(nx, ny + 1, pink).dots([[nx, ny + 2], [nx - 1, ny + 3], [nx - 2, ny + 3], [nx + 1, ny + 3], [nx + 2, ny + 3]], ink);
}

export default (w, h) => {
  // An arcade after hours: a striped wall, and a carpet with odd shapes in it.
  const p = new Pic(w, h, (x) => (Math.floor(x / 9) % 2 ? wall[2] : wall[3]));
  p.rect(0, 98, w, 17, deep).rect(0, 96, w, 2, plum[5]);
  for (let i = 0; i < 26; i++) { const x = i * 11 + (i % 3) * 2, y = 101 + ((i * 7) % 12); if (i % 3 === 0) p.line([[x, y], [x + 3, y - 2], [x + 6, y], [x + 9, y - 2]], plum[3]); else if (i % 3 === 1) p.ring(x, y, 2, 1, wall[4]); else p.poly([[x, y + 2], [x + 3, y - 1], [x + 6, y + 2]], wall[3]); }

  // The machine: its case, a row of bulbs, and the lit inside.
  const L = 84, R = 232;
  part(p, (l) => l.rect(L, 3, R - L, 106, plum[4]).rect(L, 3, 3, 106, plum[6]).rect(R - 5, 3, 5, 106, plum[2]).rect(L + 4, 109, 14, 4, deep).rect(R - 18, 109, 14, 4, deep), ink);
  part(p, (l) => l.rect(L + 6, 6, R - L - 14, 9, pink).rect(L + 6, 6, R - L - 14, 1, '#f6cbd9'), ink);
  for (let x = L + 10; x < R - 12; x += 8) p.rect(x, 9, 4, 3, (x / 8) % 2 < 1 ? butter : white);
  p.rect(L + 6, 19, R - L - 14, 66, ink).rect(L + 7, 20, R - L - 16, 64, bands(['#b7a0d6', lilac, '#cfbde6', '#d9cbec'], (x, y) => (y - 20) / 50, { soft: 0.6 }));
  const inside = { only: (x, y) => x > L + 6 && x < R - 9 && y > 19 && y < 84 }, box = p.layer();
  // Its rail, and the claw on a wire.
  box.rect(L + 7, 23, 140, 3, plum[3]).rect(L + 7, 23, 140, 1, plum[5]);
  part(box, (l) => l.rect(122, 21, 12, 7, grey).rect(122, 21, 12, 2, shade), ink);
  box.rect(127, 28, 2, 9, ink);
  part(box, (l) => l.rect(123, 36, 10, 6, pink).rect(123, 36, 10, 1, white).curve([[124, 42], [116, 47], [118, 55]], shade, 2).curve([[132, 42], [140, 47], [138, 55]], shade, 2).line([[128, 42], [128, 50]], grey, 2), ink);

  // Toys at the back, the cat, and toys in front of it.
  toys.ghost(box, 100, 62, mint); toys.star(box, 214, 60, butter); toys.shroom(box, 128, 68, pink); toys.bear(box, 152, 66, lilac);
  soft(box, (l) => l.blob([[176, 50], [160, 66], [154, 92], [200, 92], [192, 66]], grey), (q) => q.oval(177, 74, 10, 17, white), 3, 2);
  head(box, 177, 47, 18, grey, (q, T) => q.poly([T(0, -0.6), T(-0.28, 0.1), T(-0.8, 0.5), T(-0.4, 1), T(0.4, 1), T(0.8, 0.5), T(0.28, 0.1)], white), mint, true);
  toys.bunny(box, 113, 76, white); toys.bear(box, 198, 76, pink); toys.shroom(box, 141, 75, mint); toys.star(box, 97, 76, lilac); toys.ghost(box, 217, 77, white); toys.bunny(box, 163, 78, butter);
  p.put(box, 0, 0, inside);
  for (const [x, n] of [[104, 9], [118, 3], [196, 6]]) p.poly([[x, 20], [x + n, 20], [x + n - 32, 84], [x - 32, 84]], (u, v) => (inside.only(u, v) && (u + v) % 2 ? mix(p.get(u, v), '#ffffff', 0.45) : null));
  // The shelf with the stick and the buttons, the slot, and the flap for prizes.
  part(p, (l) => l.poly([[L + 3, 86], [R - 8, 86], [R - 6, 93], [L - 1, 93]], plum[5]).rect(L - 1, 93, R - L - 5, 3, plum[2]), ink);
  part(p, (l) => l.rect(97, 78, 2, 10, shade).oval(97.5, 76, 3, 3, pink).rect(94, 87, 8, 2, deep), ink);
  for (const [x, c] of [[112, pink], [122, mint], [132, butter]]) part(p, (l) => l.oval(x, 89, 3, 1.6, c), ink);
  part(p, (l) => l.rect(170, 97, 44, 11, deep).rect(172, 97, 40, 7, grey).rect(172, 97, 40, 1, shade), ink);
  part(p, (l) => l.rect(142, 97, 12, 10, plum[3]).rect(147, 99, 2, 6, ink), ink);
  p.stamp(98, 98, `
..w...w..
.www.www.
wwwwwwwww
.wwwwwww.
..wwwww..
...www...
....w....`, { w: pink });

  // A cabinet either side of it, both waiting for a coin.
  const cabinet = (x) => { part(p, (l) => l.rect(x, 26, 40, 84, plum[3]).rect(x, 26, 40, 9, plum[5]).rect(x, 66, 40, 7, plum[2]), ink); part(p, (l) => l.rect(x + 5, 39, 30, 23, '#2f4650'), ink); for (let i = 0; i < 4; i++) p.rect(x + 8 + i * 7, 43 + (i % 2) * 4, 4, 3, mint); p.rect(x + 16, 57, 8, 2, butter).rect(x + 21, 52, 2, 2, white).rect(x + 6, 68, 3, 2, pink).rect(x + 11, 68, 3, 2, butter).rect(x + 28, 68, 3, 2, mint).rect(x + 12, 82, 16, 14, plum[2]).rect(x + 19, 85, 2, 6, ink); };
  cabinet(-14); cabinet(240);

  // The friend, on a stool, with one paw on the stick.
  part(p, (l) => l.line([[42, 92], [38, 111]], shade, 2).line([[62, 92], [66, 111]], shade, 2).line([[40, 103], [64, 103]], shade).oval(52, 89, 15, 3, pink).rect(37, 89, 31, 3, '#c5809c'), ink);
  const night = '#4c4260'; dim[night] = '#3f3652';
  soft(p, (l) => l.curve([[46, 82], [34, 84], [28, 94], [33, 104], [27, 109]], night, [7, 6, 5, 5]), (q) => q.rect(20, 103, 20, 12, white));
  soft(p, (l) => l.line([[66, 58], [84, 70], [93, 77]], night, [8, 6, 5]), (q) => q.rect(88, 70, 10, 12, white));
  soft(p, (l) => l.blob([[62, 46], [51, 58], [44, 74], [42, 85], [58, 87], [68, 78], [73, 62], [72, 48]], night).oval(60, 85, 9, 3, night), (q) => q.oval(66, 86, 5, 3, white).blob([[72, 48], [68, 58], [70, 70], [80, 64], [80, 48]], white));
  soft(p, (l) => l.line([[64, 62], [72, 72], [81, 78]], night, [9, 7, 6]), (q) => q.rect(77, 72, 10, 12, white));
  p.curve([[46, 84], [48, 74], [56, 72], [62, 79]], ink);
  soft(p, (l) => l.poly([[57, 36], [54, 19], [67, 28]], night).poly([[66, 30], [71, 18], [77, 32]], night).blob([[55, 38], [59, 29], [68, 26], [77, 30], [81, 37], [84, 42], [81, 47], [72, 50], [61, 49], [55, 44]], night), (q) => q.oval(81, 45, 6, 5, white));
  p.poly([[57, 31], [56, 24], [62, 28]], pink).oval(75, 37, 2.6, 2.6, ink).oval(75.5, 37, 1.6, 1.6, butter).rect(76, 36, 1, 3, ink).rect(83, 41, 2, 2, pink).line([[78, 46], [82, 46]], ink).line([[73, 44], [62, 46]], grey).line([[73, 46], [64, 50]], grey);
  return p;
};
