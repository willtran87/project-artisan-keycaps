// Our own: a study of whether a black cat is a liquid. It takes the shape of whatever it is put in.
import { Pic, mix, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A black cat filling a glass bowl, a box, and a measuring jar, and pouring off a shelf as an experiment.';

const kraft = shades('#cbb083'), light = '#e6ca8e', wall = '#f3e6c6', coat = '#262d42', dark = '#131723', sheen = '#465070', ink = '#0a0d16', green = '#a6c66f', pink = '#ef8fa8', glass = '#fdf8e8', brown = '#5a432c';

/** A piece of black cat: a shape, darker at its foot and right, and a line round it. */
function fur(p, draw, dx = 3, dy = 4) {
  const l = p.layer(); draw(l);
  const was = l.layer().put(l);
  l.each((c, x, y) => (was.has(x + dx, y + dy) ? c : dark)).outline(ink);
  p.put(l); return l;
}
/** Its head. `mood` is 'wide', 'sly' or 'shut'. */
function head(p, x, y, r, mood = 'wide', look = 0) {
  const T = (u, v) => [x + r * u, y + r * v];
  fur(p, (l) => l.poly([T(-1, 0), T(-0.94, -1.2), T(-0.2, -0.66)], coat).poly([T(1, 0), T(0.94, -1.2), T(0.2, -0.66)], coat).blob([T(0, -0.72), T(-0.6, -0.62), T(-1.02, 0), T(-0.88, 0.52), T(-0.42, 0.78), T(0, 0.82), T(0.42, 0.78), T(0.88, 0.52), T(1.02, 0), T(0.6, -0.62)], coat), 2, 3);
  for (const s of [-1, 1]) {
    p.poly([T(s * 0.84, -0.44), T(s * 0.82, -0.9), T(s * 0.46, -0.6)], '#a35f78');
    const [ex, ey] = T(s * 0.45, 0.05).map(Math.round), k = Math.round(r * 0.24);
    if (mood === 'shut') p.curve([[ex - k, ey], [ex, ey + 2], [ex + k, ey]], green);
    else { p.oval(ex, ey, k, k, ink).oval(ex, ey, k - 0.6, k - 0.6, green).rect(ex + look, ey - k + 1, mood === 'wide' ? 2 : 1, k * 2 - 1, ink).dot(ex - 1 + look, ey - 1, glass); if (mood === 'sly') p.rect(ex - k, ey - k, k * 2 + 1, k, coat).rect(ex - k, ey, k * 2 + 1, 1, ink); }
    p.line([T(s * 0.72, 0.36), T(s * 1.36, 0.28)], '#8d93a6').line([T(s * 0.72, 0.48), T(s * 1.3, 0.6)], '#8d93a6');
  }
  const [nx, ny] = T(0, 0.34).map(Math.round);
  p.rect(nx - 1, ny, 3, 1, pink).dot(nx, ny + 1, pink).dots([[nx, ny + 2], [nx - 1, ny + 3], [nx - 2, ny + 3], [nx + 1, ny + 3], [nx + 2, ny + 3]], sheen).line([T(-0.3, -0.62), T(0.1, -0.66)], sheen);
}
/** The underside of a paw, pads and all. */
const pads = (p, x, y) => p.oval(x, y + 1, 3, 2, pink).dots([[x - 4, y - 2], [x - 4, y - 1], [x - 2, y - 4], [x - 2, y - 3], [x + 1, y - 4], [x + 1, y - 3], [x + 4, y - 2], [x + 4, y - 1]], pink);

export default (w, h) => {
  // The wall is squared paper, and the bench is a plank.
  const p = new Pic(w, h, (x, y) => (x % 10 === 4 || y % 10 === 4 ? '#ebdab4' : wall));
  p.rect(0, 100, w, 15, kraft[3]).rect(0, 100, w, 1, ink).rect(0, 101, w, 2, light).rect(0, 109, w, 1, kraft[1]);
  for (const [x, y, n] of [[8, 105, 30], [60, 106, 44], [130, 104, 26], [176, 106, 38], [232, 105, 20], [20, 112, 50], [110, 112, 34], [190, 112, 46]]) p.rect(x, y, n, 1, kraft[2]);
  for (const [x, y, a] of [[38, 102, 30], [118, 102, 46], [190, 102, 20], [230, 102, 18]]) p.oval(x, y, a, 1, kraft[2]);

  // What is known so far: a block, a drop, and a cat, on cards along a string.
  p.curve([[62, 2], [110, 7], [168, 2]], brown);
  for (const [i, x] of [[0, 72], [1, 100], [2, 128]]) {
    part(p, (l) => l.rect(x, 5, 22, 22, glass), brown); p.rect(x + 10, 3, 3, 5, pink);
    if (i === 0) p.poly([[x + 6, 14], [x + 11, 11], [x + 16, 14], [x + 11, 17]], '#d9cba6').poly([[x + 6, 14], [x + 11, 17], [x + 11, 23], [x + 6, 20]], kraft[4]).poly([[x + 16, 14], [x + 11, 17], [x + 11, 23], [x + 16, 20]], kraft[2]);
    if (i === 1) p.blob([[x + 11, 10], [x + 15, 18], [x + 11, 23], [x + 7, 18]], '#8db3c9').rect(x + 9, 17, 1, 3, glass);
    if (i === 2) p.oval(x + 11, 18, 5, 4, coat).poly([[x + 6, 17], [x + 6, 10], [x + 10, 14]], coat).poly([[x + 16, 17], [x + 16, 10], [x + 12, 14]], coat).rect(x + 8, 17, 2, 2, green).rect(x + 13, 17, 2, 2, green);
  }

  // One: the bowl. The cat is as round as the bowl is.
  const round = (x, y) => Math.hypot(x - 38, y - 70);
  fur(p, (l) => l.oval(38, 70, 27, 27, coat).each((c, x, y) => (y < 50 ? null : c)), 4, 5);
  p.curve([[16, 80], [26, 92], [42, 94], [56, 86], [60, 74], [52, 70]], sheen, 2).curve([[18, 62], [26, 56], [36, 54]], sheen);
  pads(p, 24, 70); pads(p, 44, 77);
  for (let y = 40; y < 101; y++) for (let x = 6; x < 71; x++) { const d = round(x, y); if (y >= 47 && d < 31.4 && d >= 30.2) p.dot(x, y, brown); else if (y >= 47 && d < 30.2 && d >= 27.6) p.dot(x, y, x < 38 ? glass : '#e4dcc4'); }
  p.curve([[14, 60], [18, 53], [23, 49]], glass, 2).line([[12, 68], [13, 64]], glass, 2);
  part(p, (l) => l.rect(15, 44, 47, 3, glass).rect(24, 99, 29, 2, '#e4dcc4'), brown);
  head(p, 38, 35, 18, 'wide', 0);
  fur(p, (l) => l.oval(21, 47, 5, 4, coat).oval(55, 47, 5, 4, coat), 1, 2);

  // Two: the box, which was never going to be big enough.
  part(p, (l) => l.poly([[86, 64], [74, 72], [79, 77], [88, 70]], kraft[5]).poly([[150, 64], [163, 72], [158, 77], [148, 70]], kraft[3]).rect(86, 64, 65, 36, (x) => (x > 143 ? kraft[3] : kraft[4])).rect(86, 64, 65, 2, light), ink);
  p.rect(115, 72, 8, 28, light).rect(115, 72, 1, 28, kraft[3]).line([[132, 92], [132, 86], [130, 88], [134, 88]], kraft[1]).line([[138, 92], [138, 86], [136, 88], [140, 88]], kraft[1]).rect(129, 94, 12, 1, kraft[1]);
  fur(p, (l) => l.blob([[84, 58], [92, 44], [112, 38], [138, 38], [154, 48], [159, 62], [157, 74], [151, 73], [148, 68], [140, 74], [136, 86], [130, 87], [127, 74], [116, 71], [108, 73], [104, 80], [98, 80], [95, 72], [86, 72], [82, 66]], coat));
  p.curve([[128, 44], [142, 46], [150, 56]], sheen, 2);
  fur(p, (l) => l.curve([[154, 58], [166, 68], [164, 82], [158, 92], [164, 97], [172, 97]], coat, [9, 8, 7, 7, 6, 5]), 2, 2);
  pads(p, 133, 82);
  head(p, 106, 49, 18, 'shut');

  // Three: the measuring jar, read off at the ears.
  fur(p, (l) => l.rect(179, 48, 23, 50, coat), 4, 3);
  for (const y of [58, 68, 80]) p.curve([[180, y], [190, y + 4], [200, y - 1]], sheen);
  pads(p, 187, 74); p.curve([[182, 92], [192, 95], [199, 90], [196, 86]], sheen, 2);
  part(p, (l) => l.rect(175, 98, 31, 3, '#e4dcc4').rect(176, 44, 2, 54, glass).rect(203, 44, 2, 54, '#e4dcc4').rect(174, 43, 5, 2, glass).rect(202, 43, 6, 2, glass), brown);
  for (let y = 50; y < 96; y += 5) p.rect(y % 10 ? 199 : 196, y, y % 10 ? 4 : 7, 1, glass);
  head(p, 190, 34, 16, 'sly');

  // Four: poured off a shelf.
  part(p, (l) => l.rect(224, 26, 40, 4, light).rect(224, 29, 40, 2, kraft[2]).poly([[252, 31], [256, 31], [256, 42]], kraft[2]), ink);
  fur(p, (l) => l.curve([[250, 16], [256, 8], [252, 1]], coat, [8, 7, 5]), 2, 2);
  fur(p, (l) => l.blob([[262, 12], [246, 12], [228, 15], [219, 24], [218, 42], [220, 62], [240, 62], [241, 44], [240, 32], [246, 25], [264, 25]], coat), 4, 3);
  p.curve([[224, 22], [222, 34], [223, 48]], sheen, 2);
  for (const x of [221, 238]) fur(p, (l) => l.curve([[x + 1, 62], [x, 80], [x - 1, 97]], coat, [11, 9, 9]), 2, 2);
  head(p, 230, 72, 17, 'wide', -1);
  return p;
};
