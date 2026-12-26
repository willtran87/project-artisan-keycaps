// Our own: the facets are the wall of a climbing hall, and the pink is what you hold on to.
import { Pic, hash, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A climbing hall with a wall of slate facets, three climbers on pink holds and a friend ready to catch.';

const wall = ['#262e42', '#303b52', '#3d4a62', '#4b5a76', '#5b6d8c', '#6b80a0', '#8699b6'], ink = '#161b29', pink = shades('#e0567a'), chalk = '#eef1f6', pale = '#b9c5d8', skin = ['#e9b698', '#c98d6e'], dark = ['#9c6447', '#7a4a36'];

export default (w, h) => {
  const p = new Pic(w, h, wall[2]), F = 93;
  // The wall: points that stand out more or less, with a flat sheet between every three. Light from the top left.
  const cols = 11, rows = 5, at = (i, j) => [i * 27 - 8 + (j % 2) * 13 + (hash(i, j, 1, 8) - 0.5) * 15, j * 24.5 - 6 + (j > 0 && j < 4 ? (hash(i, j, 2, 8) - 0.5) * 13 : 0), hash(i, j, 3, 8) * 24];
  const sheet = (a, b, c) => {
    const u = b.map((v, k) => v - a[k]), v = c.map((q, k) => q - a[k]); let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    if (n[2] < 0) n = n.map((q) => -q);
    const lit = (-0.55 * n[0] - 0.65 * n[1] + 0.52 * n[2]) / Math.hypot(...n), k = Math.max(0, Math.min(5, Math.round(lit * 5.4)));
    p.poly([a, b, c], wall[k]).line([a, b], wall[Math.min(6, k + 1)]).line([b, c], wall[Math.max(0, k - 1)]);
  };
  for (let j = 0; j < rows - 1; j++) for (let i = -1; i < cols; i++) { const [a, b, c, d] = [at(i, j), at(i + 1, j), at(i, j + 1), at(i + 1, j + 1)]; if (j % 2) { sheet(a, b, d); sheet(a, d, c); } else { sheet(a, b, c); sheet(b, d, c); } }

  // Blocks that are screwed on to it.
  const block = (pts, [x, y], tones) => { part(p, (l) => pts.forEach((q, i) => l.poly([q, pts[(i + 1) % pts.length], [x, y]], tones[i % tones.length])), ink); for (const q of pts) p.line([[x, y], q], wall[0]); };
  const box = ['#a3b1c8', wall[1], wall[4], '#7d8caa'];
  block([[108, 44], [118, 16], [150, 24], [142, 50]], [126, 34], [box[0], box[3], box[1], box[2]]);
  block([[8, 44], [30, 34], [42, 56], [18, 68]], [23, 48], [box[0], box[2], box[1], box[3]]);
  block([[232, 34], [256, 40], [250, 66]], [246, 45], [box[0], box[2], box[1]]);

  // The holds: a round one, a ledge, a horn and a small one. Pink is the way up, the pale ones are for somebody else.
  const hold = (x, y, kind, c = pink) => part(p, (l) => {
    if (kind === 0) l.oval(x, y, 6, 4, c[4]).oval(x - 1, y - 2, 3, 1, c[6]).oval(x + 1, y + 3, 4, 1, c[2]);
    else if (kind === 1) l.poly([[x - 7, y - 3], [x + 7, y - 3], [x + 5, y + 3], [x - 4, y + 4]], c[3]).rect(x - 7, y - 3, 14, 2, c[5]);
    else if (kind === 2) l.blob([[x - 5, y - 4], [x - 1, y], [x + 4, y - 5], [x + 6, y + 1], [x + 1, y + 5], [x - 5, y + 3]], c[4]).line([[x - 5, y - 4], [x - 2, y]], c[6]).line([[x - 2, y + 4], [x + 4, y + 2]], c[2]);
    else l.oval(x, y, 3, 2, c[4]).rect(x - 2, y - 2, 3, 1, c[6]);
  }, ink);
  const grey = [wall[0], wall[2], '#7d8caa', '#a3b1c8', pale, '#dbe2ee', chalk];
  for (const [x, y, k] of [[22, 16, 2], [52, 80, 1], [96, 78, 0], [130, 76, 3], [146, 60, 2], [176, 22, 0], [104, 10, 3], [234, 20, 2], [170, 78, 3], [12, 82, 3], [246, 45, 3]]) hold(x, y, k, grey);
  for (const [x, y, k] of [[58, 20, 1], [92, 30, 0], [60, 62, 2], [98, 57, 1], [80, 8, 2], [38, 88, 3], [122, 26, 3], [136, 38, 0], [160, 34, 1], [196, 12, 1], [212, 15, 2], [226, 32, 0], [180, 52, 0], [160, 70, 1], [188, 74, 3], [30, 50, 0], [246, 82, 1], [248, 10, 0], [10, 28, 1], [128, 4, 1]]) hold(x, y, k);
  // Chalk where hands have been.
  for (const [x, y] of [[92, 30], [58, 19], [196, 11], [136, 37], [160, 33]]) p.dots([[x - 3, y - 2], [x - 2, y - 2], [x + 1, y - 2], [x + 3, y - 1]], chalk);

  // Somebody on the wall, seen from behind: shoulders, hips, then hands and feet with the bend of each.
  const climber = ([sx, sy], [hx, hy], hands, feet, { flesh = skin, top, legs, hair, head = [0, -7], bun = 0 }) => part(p, (l) => {
    feet.forEach(([ex, ey, x, y], i) => l.line([[hx + (i ? 2 : -2), hy + 1], [ex, ey]], legs[i], [6, 4.6]).line([[ex, ey], [x, y]], legs[i], [4.4, 3]).oval(x + (i ? 1 : -1), y + 1, 2.4, 1.2, ink).rect(x + (i ? 0 : -2), y, 2, 1, pink[5]));
    l.poly([[sx - 5, sy], [sx + 5, sy], [hx + 4, hy], [hx - 4, hy]], flesh[0]).poly([[sx + 2, sy], [sx + 5, sy], [hx + 4, hy], [hx + 1, hy]], flesh[1]);
    top(l, sx, sy, hx, hy);
    l.oval(hx, hy + 1, 4, 2.4, legs[0]);
    hands.forEach(([ex, ey, x, y], i) => l.line([[sx + (i ? 5 : -5), sy + 1], [ex, ey]], flesh[i], [4, 3.2]).line([[ex, ey], [x, y]], flesh[i], [3, 2.4]).oval(x, y, 1.6, 1.4, flesh[0]));
    l.oval(sx + head[0], sy + head[1], 3.6, 4.2, hair[0]).oval(sx + head[0] - 1, sy + head[1] - 1, 2, 2, hair[1]); if (bun) l.oval(sx + head[0] + 1, sy + head[1] - 5, 2, 1.6, hair[0]);
    l.rect(hx + 2, hy - 2, 5, 5, chalk).rect(hx + 2, hy + 1, 5, 2, pale);
  }, ink);
  const sport = (l, x, y, a, b) => { const t = 0.62; l.poly([[x - 5, y + 2], [x - 1, y + 4], [x + 1, y + 4], [x + 5, y + 2], [x + (a - x) * t + 4, y + (b - y) * t], [x + (a - x) * t - 4, y + (b - y) * t]], pink[4]).line([[x - 3, y], [x, y + 5], [x + 3, y]], pink[5]).line([[x + (a - x) * t - 4, y + (b - y) * t], [x + (a - x) * t + 4, y + (b - y) * t]], pink[2]); };
  const shirt = (c) => (l, x, y, a, b) => l.poly([[x - 6, y - 1], [x + 6, y - 1], [a + 5, b], [a - 5, b]], c[4]).poly([[x + 2, y - 1], [x + 6, y - 1], [a + 5, b], [a + 1, b]], c[2]);
  climber([75, 35], [79, 52], [[63, 32, 60, 18], [88, 38, 92, 28]], [[66, 53, 62, 60], [92, 46, 97, 54]], { top: sport, legs: [wall[1], wall[0]], hair: ['#3a2230', '#5a3646'], bun: 1 });
  climber([204, 32], [198, 49], [[196, 24, 196, 10], [213, 26, 212, 12]], [[190, 57, 182, 50], [204, 60, 200, 72]], { flesh: dark, top: shirt(grey), legs: [pink[3], pink[2]], hair: [ink, '#3a3346'], head: [1, -6] });
  climber([149, 45], [147, 61], [[139, 44, 137, 35], [159, 42, 160, 32]], [[137, 63, 146, 74], [158, 60, 160, 67]], { top: shirt(shades('#e8b04a')), legs: ['#8699b6', '#5b6d8c'], hair: ['#c0683c', '#d98a58'] });

  // Thick mats on the floor, a bucket of chalk, and the friend who is looking up.
  p.rect(0, F, w, h, wall[0]).rect(0, F, w, 1, ink);
  for (const [x, n, y] of [[-6, 92, 96], [88, 84, 95], [174, 92, 97]]) part(p, (l) => { l.poly([[x + 6, y], [x + n - 6, y], [x + n, y + 11], [x, y + 11]], wall[3]).poly([[x + 6, y], [x + n - 6, y], [x + n - 5, y + 2], [x + 5, y + 2]], wall[5]).rect(x, y + 11, n, 9, pink[3]).rect(x, y + 11, n, 1, pink[5]); for (let i = x + 14; i < x + n - 4; i += 24) l.rect(i, y + 14, 8, 2, pink[1]); }, ink);
  part(p, (l) => {
    l.line([[228, 86], [225, 95], [226, 104]], wall[1], 5).line([[232, 86], [236, 95], [236, 104]], wall[0], 5).rect(222, 103, 7, 3, chalk).rect(233, 103, 7, 3, chalk);
    l.poly([[224, 72], [236, 72], [235, 88], [225, 88]], pink[4]).poly([[232, 72], [236, 72], [235, 88], [231, 88]], pink[2]);
    l.line([[225, 74], [217, 72], [212, 63]], skin[0], 3).line([[235, 74], [230, 66], [221, 60]], skin[1], 3).oval(228, 65, 4, 4.4, skin[0]).poly([[227, 60], [233, 61], [234, 70], [229, 69]], '#3a2230').dot(225, 64, ink);
  }, ink);
  part(p, (l) => l.rect(108, 92, 13, 11, pale).rect(117, 92, 4, 11, '#7d8caa').oval(114, 92, 6, 1.6, chalk).rect(108, 97, 13, 2, pink[4]), ink);
  part(p, (l) => l.blob([[34, 103], [35, 96], [41, 93], [48, 96], [50, 103]], pink[4]).rect(38, 97, 7, 5, pink[2]).ring(42, 92, 3, 3, pink[2]), ink);
  return p;
};
