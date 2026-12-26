// Our own: a strawberry cake, and three cats who were told to stay off the table.
import { Pic, hash, mix, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'Three cats behind a tea table reaching for a strawberry cream cake, with creamy pawprints on the cloth.';

const grey = '#d8d6d6', pink = '#d9a9a6', cream = '#f3f1f0', dark = '#3f3a3b', ink = '#2c2527', rose = shades('#cc8f8d'), red = '#c4525a', wine = '#93353f', leaf = '#86a37a', sponge = '#ecd2ae', bean = '#e79a9c', fawn = '#d3b7a6', gold = '#e2b65f', blue = '#86a9b5';
const dim = { [cream]: '#d5cfcf', [dark]: '#322d2e', [fawn]: '#b89a89', [pink]: '#c08e8c', [red]: wine, [grey]: '#bfbbbc' };

/** A shape, its markings, a shaded foot and right side, and a line round it. */
function soft(p, draw, marks, dx = 2, dy = 3) {
  const l = p.layer(), q = p.layer(); draw(l); marks?.(q);
  l.put(q, 0, 0, { only: (x, y) => l.has(x, y) });
  const was = l.layer().put(l);
  l.each((c, x, y) => (was.has(x + dx, y + dy) ? c : dim[c] ?? c)).outline(ink);
  p.put(l); return l;
}
const berry = (p, x, y, k = 1) => { soft(p, (l) => l.blob([[x - 4 * k, y - 3 * k], [x, y - 4 * k], [x + 4 * k, y - 3 * k], [x + 3 * k, y + 2 * k], [x, y + 5 * k], [x - 3 * k, y + 2 * k]], red), null, 1, 1); p.dots([[x - 2, y - 1], [x + 1, y], [x - 1, y + 2]], '#f2c9b8').rect(x - 2, y - Math.round(4 * k), 5, 1, leaf).dot(x, y - Math.round(4 * k) - 1, leaf); };
/** A cat's head: `marks(q, T)` draws the patches, in lengths of half its width from the middle. `look` is where the eyes go. */
function head(p, x, y, r, coat, marks, iris, look = 0) {
  const T = (u, v) => [x + r * u, y + r * v];
  soft(p, (l) => l.poly([T(-1, 0), T(-0.9, -1.2), T(-0.2, -0.66)], coat).poly([T(1, 0), T(0.9, -1.2), T(0.2, -0.66)], coat).blob([T(0, -0.72), T(-0.6, -0.62), T(-1.02, 0), T(-0.88, 0.52), T(-0.42, 0.78), T(0, 0.82), T(0.42, 0.78), T(0.88, 0.52), T(1.02, 0), T(0.6, -0.62)], coat), (q) => marks(q, T));
  for (const s of [-1, 1]) {
    p.poly([T(s * 0.84, -0.42), T(s * 0.8, -0.92), T(s * 0.44, -0.6)], bean);
    const [ex, ey] = T(s * 0.45, 0.04).map(Math.round), k = Math.round(r * 0.22);
    p.oval(ex, ey, k, k, ink).oval(ex, ey, k - 1, k - 1, iris).oval(ex + look, ey, k - 2, k - 1.6, ink).dot(ex + look - 1, ey - 1, cream);
    p.line([T(s * 0.74, 0.36), T(s * 1.38, 0.28)], '#a59c9c').line([T(s * 0.74, 0.48), T(s * 1.32, 0.58)], '#a59c9c');
  }
  const [nx, ny] = T(0, 0.34).map(Math.round);
  p.rect(nx - 1, ny, 3, 1, bean).dot(nx, ny + 1, bean).dots([[nx, ny + 2], [nx - 1, ny + 3], [nx - 2, ny + 3], [nx + 1, ny + 3], [nx + 2, ny + 3]], ink);
}
/** A paw laid on the table edge. */
const paw = (p, x, y, c) => { soft(p, (l) => l.blob([[x - 6, y - 5], [x, y - 8], [x + 6, y - 5], [x + 7, y + 2], [x, y + 5], [x - 7, y + 2]], c), null, 1, 2); p.rect(x - 2, y + 1, 1, 3, ink).rect(x + 2, y + 1, 1, 3, ink); };

export default (w, h) => {
  // Striped wallpaper, and bunting.
  const p = new Pic(w, h, (x) => (Math.floor(x / 10) % 2 ? pink : '#e0b7b3'));
  for (let x = 5; x < w; x += 20) for (let y = 6; y < 70; y += 14) p.dots([[x, y - 1], [x - 1, y], [x + 1, y], [x, y + 1]], cream);
  const sag = (x) => 4 + 9 * Math.sin((Math.PI * ((x + 30) % 92)) / 92);
  for (let i = 0, x = 2; x < w; x += 13, i++) { const y = sag(x + 5); part(p, (l) => l.poly([[x, y], [x + 10, sag(x + 10)], [x + 5, y + 11]], [cream, red, grey, rose[2]][i % 4]), ink); }
  p.line(Array.from({ length: w }, (_, x) => [x, sag(x)]), ink);

  // The cats stand behind the table.
  head(p, 32, 62, 23, dark, (q, T) => q.poly([T(0, -0.4), T(-0.22, 0.12), T(-0.62, 0.4), T(-0.5, 1), T(0.5, 1), T(0.62, 0.4), T(0.22, 0.12)], cream), gold, 2);
  soft(p, (l) => l.blob([[168, 40], [150, 62], [148, 90], [192, 90], [186, 62]], cream), null);
  head(p, 168, 44, 20, cream, (q, T) => q.blob([T(0.1, -1.3), T(1.3, -1.3), T(1.2, 0), T(0.6, 0.3), T(0.2, -0.2)], grey), blue, -2);
  soft(p, (l) => l.blob([[228, 48], [210, 66], [206, 90], [252, 90], [248, 66]], fawn), (q) => q.oval(228, 78, 9, 14, cream));
  head(p, 228, 51, 20, fawn, (q, T) => { q.oval(...T(0, 0.5), 10, 7, cream); for (const s of [-1, 0, 1]) q.line([T(s * 0.22, -0.8), T(s * 0.18, -0.42)], '#b18f7d', 2); }, leaf, 0);

  // The table: its top, and the cloth hanging down in front with a lace edge.
  p.rect(0, 70, w, 24, '#e9e7e7').rect(0, 70, w, 1, ink).rect(0, 71, w, 1, '#ffffff').rect(0, 94, w, 21, grey);
  for (let x = 0; x < w; x += 12) p.rect(x, 97, 6, 18, '#cbc8c8');
  for (let x = -4; x < w; x += 10) p.oval(x + 4.5, 95, 5, 5, '#a9a3a4').oval(x + 4.5, 94, 5, 5, cream).rect(x + 4, 95, 2, 2, pink);
  p.rect(0, 91, w, 2, cream).rect(0, 93, w, 1, '#c9c4c5');

  // The cake on its stand, with a slice gone and one strawberry on its way.
  const X = 100, Y = 40, R = 31;
  p.oval(X, 86, 24, 3, '#c9c4c5');
  soft(p, (l) => l.poly([[X - 4, 70], [X + 4, 70], [X + 6, 80], [X + 15, 85], [X - 15, 85], [X - 6, 80]], cream).oval(X, 68, 39, 4, cream), (q) => q.rect(X - 40, 70, 80, 3, grey));
  soft(p, (l) => l.rect(X - R, Y, R * 2 + 1, 24, cream).oval(X, 63, R, 5, cream).oval(X, Y, R, 7, cream), (q) => q.rect(X - R, 53, R * 2 + 1, 3, pink).rect(X + 20, Y, 12, 40, '#ded8d8'));
  p.poly([[X + 2, Y - 1], [X + 8, Y + 7], [X + 8, 68], [X + 2, 60]], sponge).poly([[X + 2, Y - 1], [X + 27, Y + 4], [X + 27, 66], [X + 2, 60]], '#dfc096');
  for (const y of [47, 56]) p.poly([[X + 2, y - 1], [X + 8, y + 5], [X + 8, y + 9], [X + 2, y + 3]], cream).poly([[X + 2, y - 1], [X + 27, y + 2], [X + 27, y + 6], [X + 2, y + 3]], cream).line([[X + 4, y + 3], [X + 7, y + 6]], red, 2).line([[X + 9, y + 2], [X + 24, y + 4]], red, 2);
  p.line([[X + 2, Y - 1], [X + 8, Y + 7], [X + 8, 68]], ink).line([[X + 2, Y - 1], [X + 27, Y + 4], [X + 27, 66]], ink).line([[X + 2, Y - 1], [X + 2, 60]], '#c9a87c');
  for (const x of [-26, -13, 0]) p.oval(X + x + 1, 64, 4, 2.4, '#ffffff');
  for (let x = -29; x < 2; x += 7) soft(p, (l) => l.oval(X + x + 2, Y + 7 - Math.abs(x + 10) * 0.12, 3, 3, cream), null, 1, 1);
  for (const [x, y] of [[-23, 36], [-8, 33], [22, 34], [-15, 40]]) berry(p, X + x, y);

  // Paws: two that are only resting, one in the act, and one held up to swear by.
  paw(p, 13, 74, cream); paw(p, 51, 74, cream);
  soft(p, (l) => l.curve([[158, 72], [148, 54], [134, 40], [124, 33]], cream, [15, 11, 10, 10]), null, 1, 3);
  p.line([[120, 30], [122, 32]], ink).line([[119, 34], [121, 35]], ink);
  berry(p, 114, 29, 1.2);
  paw(p, 182, 74, cream);
  soft(p, (l) => l.line([[203, 74], [200, 52]], fawn, [13, 11]).oval(200, 43, 10, 10, cream).oval(191, 37, 3.4, 4, cream).oval(197, 32, 3.4, 4, cream).oval(204, 32, 3.4, 4, cream).oval(209, 38, 3.4, 4, cream), null, 1, 2);
  p.blob([[200, 40], [206, 45], [204, 49], [200, 48], [196, 49], [194, 45]], bean);
  for (const [x, y] of [[191, 37], [197, 33], [204, 33], [209, 38]]) p.oval(x, y, 1.6, 2, bean);
  paw(p, 246, 74, cream);
  // Cream on the cheeks of the one who swears.
  p.oval(236, 62, 4, 2, '#ffffff').oval(219, 61, 2, 1.6, '#ffffff').oval(229, 66, 2.4, 1.4, '#ffffff');

  // A bowl of strawberries, a jug, and prints that lead away from it.
  for (const [x, y] of [[199, 76], [208, 74], [216, 76], [204, 71], [212, 71]]) berry(p, x, y);
  soft(p, (l) => l.blob([[190, 78], [225, 78], [221, 88], [214, 92], [201, 92], [194, 88]], cream), (q) => q.rect(188, 82, 40, 2, red));
  soft(p, (l) => l.blob([[142, 68], [156, 68], [158, 82], [154, 89], [144, 89], [140, 82]], grey).poly([[142, 68], [137, 66], [142, 73]], grey).ring(160, 77, 4, 5, grey, 0, 2), (q) => q.rect(138, 78, 24, 3, pink));
  const print = (x, y) => p.oval(x, y, 3, 1.6, pink).dots([[x - 4, y - 2], [x - 3, y - 2], [x - 1, y - 4], [x, y - 4], [x + 3, y - 3], [x + 4, y - 3], [x - 4, y - 1], [x + 5, y - 2]], pink);
  for (const [x, y] of [[133, 84], [124, 80], [70, 81], [62, 86], [50, 83], [41, 88], [28, 84], [18, 89], [6, 85], [172, 81], [181, 87], [236, 82], [245, 88]]) print(x, y);
  return p;
};
