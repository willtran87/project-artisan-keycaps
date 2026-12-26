// Our own: the ogre's first week at school.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { part, petals } from '../bits.mjs';

export const shows = 'A pink ogre squeezed behind a school desk, his iron club in the umbrella stand, cherry trees outside.';

const ink = '#15051b', sky = ['#5fa9ec', '#87c8fb', '#aeddff', '#d8f0ff'], wall = ['#7c83c6', '#a5abe4', '#bcc1ef', '#d5d8f7'], deep = shades('#014a8d'), pink = ['#a3406f', '#d3688f', '#f08cb0', '#f9b7d3', '#ffdbe8'], wood = shades('#c9986c'), white = '#f7f6ff', skin = '#f7cfb2', skin2 = '#dfa088', iron = ['#3a3350', '#5a5478', '#8984a6', '#c4c1da'], gold = '#ffd76a', hair = ['#2a1733', '#4b2f55', '#8a4f3f'];

/** A school desk from the front, its top `n` dots wide. */
const desk = (p, x, y, n) => part(p, (l) => { for (const d of [-1, 1]) l.rect(Math.round(x + d * (n / 2 - 3)) - 1, y + 4, 2, 25, iron[2]); l.rect(Math.round(x - n / 2 + 3), y + 4, n - 6, 6, iron[1]).rect(Math.round(x - n / 2), y, n, 4, wood[4]).rect(Math.round(x - n / 2), y, n, 1, wood[6]); }, ink);

export default (w, h) => {
  const p = new Pic(w, h, bands([wall[2], wall[1], wall[1]], (x, y) => y / 80, { soft: 0.6 }));
  // Windows, with the cherry trees behind them.
  const views = [[6, 74], [84, 152], [162, 232]];
  for (const [a, b] of views) {
    part(p, (l) => l.rect(a - 3, 9, b - a + 6, 54, white).rect(a, 12, b - a, 48, bands([sky[1], sky[1], sky[2], sky[3]], (x, y) => (y - 12) / 48, { soft: 0.6 })), ink);
    const only = (x, y) => x >= a && x < b && y >= 12 && y < 60, out = p.layer();
    for (const [x, y, n] of [[30, 30, 22], [112, 22, 26], [190, 26, 24], [140, 40, 18]]) out.rect(x - n / 2, y, n, 4, white).rect(x - n / 2 + 4, y - 3, n - 11, 3, white).rect(x - n / 2 + 2, y + 4, n - 4, 1, sky[3]);
    for (let x = 0; x < w; x += 1) { const y = 54 + Math.round(2 * Math.sin(x / 9)); out.rect(x, y, 1, 8, '#7fb6c9'); }
    for (const [x, y, s] of [[14, 40, 1], [70, 46, 0.8], [96, 42, 0.9], [150, 36, 1.1], [222, 40, 1.1]]) {
      out.line([[x, 62], [x + 1, 46], [x - 3, 36]], hair[1], [5, 3]).line([[x + 1, 48], [x + 10 * s, 38]], hair[1], 2);
      for (const [u, v, r] of [[-9, -6, 9], [3, -14, 11], [14, -5, 9], [0, -2, 9]]) out.oval(x + u * s, y - 8 + v * s, r * s, r * s * 0.8, pink[2]);
      for (const [u, v, r] of [[-10, -8, 7], [2, -16, 9], [13, -7, 7], [-1, -4, 6]]) out.oval(x + u * s, y - 8 + v * s, r * s, r * s * 0.75, pink[3]);
      for (const [u, v] of [[-12, -10], [0, -19], [12, -9], [5, -12], [-4, -7]]) out.rect(Math.round(x + u * s), Math.round(y - 8 + v * s), 3, 1, pink[4]);
    }
    p.put(out, 0, 0, { only });
    for (let i = 0; i < 12; i++) { const x = a + 2 + Math.floor(hash(i, a, 1, 1) * (b - a - 5)), y = 15 + Math.floor(hash(i, a, 2, 1) * 42); p.dots([[x, y], [x + 1, y]], pink[4]); }
    p.rect(Math.round((a + b) / 2) - 1, 12, 3, 48, white).rect(Math.round((a + b) / 2) + 1, 12, 1, 48, wall[1]).rect(a, 34, b - a, 2, white).rect(a - 5, 62, b - a + 10, 3, wall[3]).rect(a - 5, 65, b - a + 10, 1, wall[0]);
  }
  // A clock, the panelling and the floor.
  p.rect(0, 74, w, 14, wall[0]).rect(0, 74, w, 1, ink).rect(0, 75, w, 1, wall[2]); for (let x = 6; x < w; x += 14) p.rect(x, 77, 1, 11, '#676eb2');
  p.rect(0, 88, w, 27, bands([deep[5], deep[4], deep[3]], (x, y) => (y - 88) / 27, { soft: 0.6 })).rect(0, 88, w, 1, ink);
  for (const [y, k] of [[93, 0], [99, 7], [107, 3]]) { p.rect(0, y, w, 1, deep[3]); for (let x = k * 6; x < w; x += 52) p.rect(x, y, 1, y < 95 ? 6 : 8, deep[3]); }
  part(p, (l) => l.oval(246, 22, 9, 9, white), ink); p.line([[246, 22], [246, 16]], ink).line([[246, 22], [250, 24]], ink); for (const [x, y] of [[246, 14], [254, 22], [246, 30], [238, 22]]) p.dot(x, y, deep[4]);

  // The umbrella stand, with his club in it.
  p.oval(246, 109, 13, 2, deep[2]);
  part(p, (l) => l.line([[238, 100], [235, 62]], pink[1], 3).line([[235, 62], [235, 58], [231, 57]], wood[4], 2).poly([[232, 66], [238, 64], [243, 96], [235, 98]], (x) => (x > 238 ? pink[1] : pink[2])), ink);
  part(p, (l) => { l.poly([[242, 50], [246, 46], [254, 46], [258, 50], [254, 96], [246, 96]], (x) => iron[x < 247 ? 2 : x > 253 ? 0 : 1]); for (let y = 52, k = 0; y < 92; y += 7, k++) for (const x of k % 2 ? [246, 252] : [244, 249, 254]) l.rect(x, y, 2, 2, iron[3]).rect(x, y + 2, 2, 1, ink); }, ink);
  part(p, (l) => { l.rect(232, 86, 27, 23, deep[4]).rect(232, 86, 5, 23, deep[5]).rect(254, 86, 5, 23, deep[3]).rect(231, 84, 29, 3, deep[6]); l.rect(236, 93, 19, 1, deep[2]).rect(236, 101, 19, 1, deep[2]); }, ink);

  // Three of his classmates: one with a question, one asleep, and one who has seen him.
  const kid = (x, hue, girl, pose) => {
    p.oval(x, 112, 17, 2, deep[2]);
    const y = pose === 'nap' ? 80 : 68;
    part(p, (l) => { for (const d of [-5, 2]) l.rect(x + d, 96, 4, 9, skin).rect(x + d, 103, 4, 5, white).rect(x + d - 1, 107, 6, 4, hair[1]); l.rect(x - 9, 92, 19, 8, deep[2]); }, ink);
    if (pose !== 'nap') part(p, (l) => l.poly([[x - 10, 92], [x - 9, 80], [x - 4, 76], [x + 4, 76], [x + 9, 80], [x + 10, 92]], (u) => (u > x + 5 ? wall[3] : white)).poly([[x - 6, 76], [x + 6, 76], [x, 84]], deep[4]).rect(x - 1, 82, 3, 4, pink[1]), ink);
    if (pose === 'ask') part(p, (l) => l.line([[x - 8, 82], [x - 14, 68], [x - 13, 56]], white, [5, 4, 4]).oval(x - 13, 54, 2, 3, skin), ink);
    if (girl) part(p, (l) => l.oval(x - 9, y + 3, 3, 6, hue).oval(x + 9, y + 3, 3, 6, hue), ink);
    part(p, (l) => l.oval(x, y, 8, 8, (u, v) => (u > x + 5 ? skin2 : skin)).each((c, u, v) => (v < y - 2 - (Math.abs(u - x) % 4 < 2 ? 1 : 0) || Math.abs(u - x) > 7 ? hue : c)), ink);
    if (pose === 'nap') p.line([[x - 5, y + 2], [x - 2, y + 2]], ink).line([[x + 2, y + 2], [x + 5, y + 2]], ink).rect(x, y + 5, 2, 1, ink);
    else { const d = pose === 'look' ? 2 : 0, u = pose === 'look' ? -1 : 0; p.rect(x - 4 + d, y + 1 + u, 2, 3, ink).rect(x + 3 + d, y + 1 + u, 2, 3, ink); if (pose === 'look') p.rect(x + 1, y + 5, 2, 2, ink); else p.line([[x - 1, y + 5], [x + 1, y + 5]], ink); p.rect(x - 6, y + 4, 2, 1, pink[2]).rect(x + 5, y + 4, 2, 1, pink[2]); }
    desk(p, x, 88, 36);
    if (pose === 'nap') part(p, (l) => l.line([[x - 13, 86], [x - 6, 87], [x + 10, 86]], white, 5).oval(x + 12, 86, 2, 2, skin), ink); else part(p, (l) => l.rect(x - 7, 85, 14, 3, white).rect(x, 85, 1, 3, wall[1]), ink);
  };
  kid(28, hair[0], false, 'ask'); kid(78, hair[2], true, 'nap'); kid(128, hair[1], true, 'look');

  // The ogre. His knees do not go under.
  const X = 190;
  p.oval(X, 112, 38, 3, deep[2]);
  for (const d of [-1, 1]) part(p, (l) => l.line([[X + d * 22, 110], [X + d * 29, 88]], deep[2], 13).rect(X + d * 22 - 9, 107, 19, 5, white).rect(X + d * 22 - 9, 107, 19, 2, pink[1]), ink);
  part(p, (l) => l.blob([[X - 30, 96], [X - 33, 70], [X - 27, 55], [X - 12, 49], [X + 12, 49], [X + 27, 55], [X + 33, 70], [X + 30, 96]], (x) => (x > X + 20 ? '#1d1c4a' : x < X - 24 ? deep[4] : deep[2])).poly([[X - 9, 49], [X + 9, 49], [X + 5, 90], [X - 5, 90]], white), ink);
  p.line([[X - 9, 52], [X - 5, 90]], ink).line([[X + 9, 52], [X + 5, 90]], ink); for (const y of [62, 71, 80]) p.rect(X - 11 + (y > 70 ? 1 : 0), y, 2, 2, gold);
  part(p, (l) => { for (const [a, b, r] of [[-20, 32, 7], [-17, 22, 8], [-9, 15, 8], [2, 13, 9], [12, 17, 8], [19, 25, 8], [20, 34, 6]]) l.oval(X + a, b, r, r, hair[0]); }, ink);
  for (const [a, b] of [[-19, 20], [-10, 12], [1, 10], [12, 15]]) p.line([[X + a - 3, b + 2], [X + a, b - 2], [X + a + 3, b - 2]], hair[1]);
  for (const d of [-1, 1]) part(p, (l) => l.poly([[X + d * 22, 34], [X + d * 32, 28], [X + d * 23, 43]], d < 0 ? pink[2] : pink[1]), ink);
  part(p, (l) => l.blob([[X - 21, 32], [X - 16, 21], [X, 18], [X + 16, 21], [X + 21, 32], [X + 19, 46], [X + 10, 54], [X - 10, 54], [X - 19, 46]], (x, y) => (x > X + 13 || y > 51 ? pink[1] : x < X - 15 ? pink[3] : pink[2])), ink);
  part(p, (l) => l.blob([[X - 16, 24], [X - 9, 19], [X + 9, 19], [X + 16, 24], [X + 9, 23], [X + 5, 27], [X, 23], [X - 6, 27], [X - 9, 23]], hair[0]), null);
  for (const d of [-1, 1]) part(p, (l) => l.poly([[X + d * 6, 19], [X + d * 9, 3], [X + d * 15, 19]], (x, y) => (y % 5 === 0 && y > 8 ? '#d9b27a' : x > X + d * 11 ? '#f3dfae' : '#fff3cf')), ink);
  for (const d of [-1, 1]) { p.line([[X + d * 13, 28], [X + d * 5, 31]], ink, 3); part(p, (l) => l.oval(X + d * 8, 36, 4, 4, white), ink); p.rect(X + d * 8 - 1, 37, 3, 3, ink); }
  p.oval(X - 14, 44, 3, 1.5, pink[1]).oval(X + 14, 44, 3, 1.5, pink[0]).rect(X - 3, 40, 2, 2, pink[0]).rect(X + 2, 40, 2, 2, pink[0]);
  p.line([[X - 9, 46], [X - 4, 48], [X + 4, 48], [X + 9, 46]], ink); part(p, (l) => l.poly([[X - 8, 47], [X - 5, 48], [X - 7, 43]], white).poly([[X + 8, 47], [X + 5, 48], [X + 7, 43]], white), ink); p.rect(X, 48, 5, 4, '#e0496f').rect(X, 48, 5, 1, ink);
  desk(p, X, 86, 36);
  part(p, (l) => l.poly([[X - 15, 83], [X + 7, 83], [X + 9, 87], [X - 16, 87]], white), ink); p.line([[X - 12, 85], [X - 6, 85]], wall[0]).line([[X - 4, 85], [X, 85]], wall[0]);
  // Two arms, and one very small pencil.
  part(p, (l) => l.line([[X - 27, 62], [X - 31, 78], [X - 19, 84]], deep[3], [12, 12, 10]).oval(X - 13, 84, 6, 4, pink[2]), ink);
  part(p, (l) => l.line([[X + 27, 62], [X + 32, 76], [X + 20, 80]], '#1d1c4a', [12, 12, 10]), ink);
  part(p, (l) => l.line([[X + 4, 84], [X + 9, 72]], gold, 2), ink);
  part(p, (l) => l.oval(X + 11, 79, 6, 5, pink[2]).oval(X + 13, 81, 4, 3, pink[1]), ink); p.line([[X + 6, 78], [X + 10, 78]], ink).line([[X + 6, 81], [X + 10, 81]], ink);
  petals(p, 16, [pink[3], pink[4]], 8, (x, y) => y > 92);
  return p;
};
