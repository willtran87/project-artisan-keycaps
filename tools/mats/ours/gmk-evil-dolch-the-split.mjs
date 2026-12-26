// Our own: a keyboard that has come apart, and the two who were sent to mend it.
import { Pic, bands, noise, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A keyboard split down the middle over a burning chasm, with two small devils in hard hats to mend it.';

const ink = '#120e0f', black = '#292727', coal = ['#171415', '#211d1e', '#292727', '#3a3535', '#514a49', '#6f6664'], red = '#ac313c', hot = '#d8464a', deep = '#6f282e', dark = '#451a1f', white = '#f0eeea', grey = '#b8b0ac', fire = '#f0804a', glow = '#fbd08a';

/** Legends that spell nothing. */
const SIGNS = ['x.x\nxxx\nx.x', 'xx.\n.x.\nxxx', 'xxx\nx..\nxxx', 'x.x\n.x.\n.x.', 'xx.\nx.x\nxx.', '.x.\nx.x\nxxx', 'x..\nx..\nxxx'];

/** One half of the board, seen from the front and above. `left` says which end is the clean one. */
function half(p, x, y, cols, left) {
  const n = 13, rows = 4, W = cols * n;
  const body = part(p, (l) => {
    const cut = [[3, -4], [5, 2], [1, 5], [8, 14], [4, 17], [9, 25], [2, 31], [7, 38], [5, 48]].map(([a, b], i) => [left ? x + W + a : x - 2 - [6, 2, 5, 1, 7, 3, 9, 4, 6][i], y + b]); if (!left) cut.reverse();
    l.poly(left ? [[x - 4, y - 4], ...cut, [x - 4, y + 48]] : [[x + W + 3, y + 48], ...cut, [x + W + 3, y - 4]], coal[3]);
    l.each((c, u, v) => (v < y - 2 ? coal[5] : v > y + 42 ? coal[1] : v > y + 40 ? coal[4] : c));
  }, ink);
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const a = x + i * n, b = y + j * 10, esc = left ? i === 0 && j === 0 : i === cols - 1 && j === 2, mod = left ? i === 0 : i === cols - 1, t = esc ? [deep, red, hot, white] : mod ? [dark, deep, '#8c3239', grey] : [coal[1], white, '#ffffff', black];
    p.rect(a, b, n - 1, 9, ink).rect(a + 1, b, n - 3, 8, mod || esc ? t[0] : grey).rect(a + 2, b, n - 5, 6, t[1]).rect(a + 2, b, n - 5, 1, t[2]);
    p.stamp(a + 4, b + 2, SIGNS[(i * 5 + j * 3 + (left ? 0 : 4)) % SIGNS.length], { x: t[3] });
  }
  return body;
}

export default (w, h) => {
  const p = new Pic(w, h, bands([hot, red, deep, dark, '#331519', coal[1], coal[0]], (x, y) => Math.hypot((x - 130) * 0.62, y - 72) / 92, { soft: 0.7 }));
  // A hall of pillars, and lamps on long flexes, as offices have.
  for (const [x, n] of [[8, 14], [60, 11], [98, 8], [154, 8], [189, 11], [238, 14]]) p.rect(x, 0, n, 80, coal[0]).rect(x < 130 ? x + n - 2 : x, 0, 2, 80, dark).rect(x - 2, 0, n + 4, 5, coal[1]);
  for (const x of [38, 222]) { p.rect(x, 0, 1, 14, ink); p.poly([[x - 5, 21], [x + 6, 21], [x + 22, 52], [x - 21, 52]], (u, v) => (v < 34 || (u + v) % 2 ? deep : null)); part(p, (l) => l.poly([[x - 3, 13], [x + 4, 13], [x + 9, 20], [x - 8, 20]], red).line([[x - 3, 13], [x - 8, 20]], hot), ink); p.rect(x - 5, 21, 11, 2, glow); }

  // The chasm.
  const heat = bands([red, hot, hot, fire, glow], (x, y) => (y - 62) / 56 - Math.abs(x - 130) * 0.004, { soft: 0.6 });
  p.poly([[100, 64], [160, 64], [152, 116], [108, 116]], heat);
  for (const [x, y, n] of [[116, 112, 20], [128, 114, 32], [141, 112, 17], [122, 116, 12], [136, 116, 14]]) p.blob([[x - 5, y + 6], [x - 4, y - n * 0.4], [x, y - n], [x + 3, y - n * 0.5], [x + 5, y + 6]], fire).blob([[x - 2, y + 6], [x - 2, y - n * 0.2], [x, y - n * 0.6], [x + 2, y - n * 0.2], [x + 2, y + 6]], glow);

  // Two cliffs, close enough to shout.
  const cliff = (points) => { const l = part(p, (q) => q.poly(points, coal[2]), ink); l.each((c, x, y) => { if (c === ink) return c; const n = noise(x / 6, y / 13, 4), side = Math.abs(x - 130) < 30 + noise(y / 7, 2, 2) * 7; return side ? (n > 0.55 ? red : deep) : n > 0.62 ? coal[3] : n < 0.32 ? coal[1] : c; }); p.put(l); };
  cliff([[-2, 82], [60, 80], [106, 82], [112, 90], [104, 99], [113, 108], [108, 118], [-2, 118]]);
  cliff([[262, 82], [200, 80], [154, 82], [147, 91], [156, 99], [148, 108], [153, 118], [262, 118]]);
  for (const [x0, x1] of [[0, 106], [155, 260]]) for (let x = x0; x < x1; x++) p.dot(x, 82 - Math.round(1.5 * Math.sin(((x - x0) / 106) * Math.PI)), coal[4]);

  // The halves.
  half(p, 14, 47, 6, true);
  half(p, 168, 47, 6, false);
  // The keys that were in the middle when it went.
  for (const [x, y, t] of [[118, 58, 0.3], [139, 70, -0.4], [122, 83, -0.2]]) part(p, (l) => { const c = Math.cos(t), s = Math.sin(t), at = (a, b) => [x + a * c - b * s, y + a * s + b * c]; l.poly([at(-6, -5), at(6, -5), at(6, 5), at(-6, 5)], grey).poly([at(-4, -5), at(4, -5), at(4, 2), at(-4, 2)], white); }, ink);

  // The cable: coiled, and doing its best.
  const rope = smooth([[90, 40], [104, 30], [130, 37], [156, 30], [170, 40]], false, 24);
  part(p, (l) => l.line(rope, deep, 3), ink);
  for (let i = 4; i < rope.length - 3; i += 4) p.line([[rope[i][0] - 1, rope[i][1] + 2], [rope[i][0] + 1, rope[i][1] - 2]], hot);

  // The devils: one pulls, the other has a cushion and a plan.
  const devil = (x, y, f) => {
    p.curve([[x - f * 6, y - 3], [x - f * 14, y - 1], [x - f * 17, y - 9]], ink, 3); p.curve([[x - f * 6, y - 3], [x - f * 14, y - 1], [x - f * 17, y - 9]], red);
    part(p, (l) => l.poly([[x - f * 17 - 3, y - 9], [x - f * 17 + 3, y - 9], [x - f * 17, y - 14]], hot), ink);
    part(p, (l) => {
      l.line([[x - 3, y - 5], [x - 3 - f * 2, y]], red, 4).line([[x + 4, y - 5], [x + 4 + f, y]], red, 4);
      l.blob([[x - 6, y - 5], [x - 6, y - 14], [x, y - 18], [x + 6, y - 14], [x + 6, y - 5]], red).rect(x - 5, y - 12, 11, 9, coal[3]).rect(x - 5, y - 17, 2, 6, coal[3]).rect(x + 4, y - 17, 2, 6, coal[3]).rect(x - 2, y - 10, 5, 3, coal[5]);
      l.blob([[x - 9, y - 22], [x - 7, y - 30], [x, y - 32], [x + 7, y - 30], [x + 9, y - 22], [x + 5, y - 16], [x - 5, y - 16]], red);
      l.poly([[x - 7, y - 28], [x - 13, y - 31], [x - 12, y - 38], [x - 10, y - 33], [x - 5, y - 32]], '#e3d3c6').poly([[x + 7, y - 28], [x + 13, y - 31], [x + 12, y - 38], [x + 10, y - 33], [x + 5, y - 32]], '#e3d3c6');
      l.blob([[x - 8, y - 28], [x - 6, y - 35], [x, y - 38], [x + 6, y - 35], [x + 8, y - 28]], white).rect(x - 10, y - 28, 21, 2, white).rect(x - 1, y - 38, 3, 9, '#ffffff').rect(x - 10, y - 27, 21, 1, grey).rect(x + f * 2 - 2, y - 34, 5, 5, coal[3]).rect(x + f * 2 - 1, y - 33, 3, 3, glow);
      l.each((c, u, v) => (c === red && v < y - 16 && u < x - 4 ? hot : c === red && u > x + 5 ? deep : c === white && u > x + 4 ? grey : c));
    }, ink);
    for (const s of [-3, 3]) p.rect(x + s + f - 1, y - 25, 3, 4, white).rect(x + s + f + (f > 0 ? 0 : -1), y - 24, 2, 2, ink);
  };
  devil(96, 42, 1); p.rect(95, 24, 5, 1, ink);
  part(p, (l) => l.line([[91, 29], [98, 34], [104, 31]], red, 4).oval(105, 31, 2, 2, hot), ink); part(p, (l) => l.line([[102, 28], [108, 30]], red, 3).oval(110, 31, 2, 2, hot), ink);
  devil(200, 42, -1);
  p.rect(195, 24, 5, 1, ink).dots([[194, 23], [200, 23]], ink);
  part(p, (l) => l.blob([[176, 43], [177, 36], [188, 34], [193, 37], [193, 43]], hot).line([[179, 38], [189, 37]], white), ink);
  part(p, (l) => l.line([[196, 29], [188, 30], [183, 34]], red, 4).oval(182, 34, 2, 2, hot), ink);

  // Desk things on each side, and sparks.
  part(p, (l) => l.rect(226, 33, 10, 10, white).rect(226, 33, 3, 10, '#ffffff').ring(238, 38, 3, 3, white).rect(229, 36, 4, 4, red), ink);
  part(p, (l) => l.poly([[22, 43], [20, 30], [36, 30], [34, 43]], deep).rect(20, 30, 16, 2, red), ink);
  part(p, (l) => l.line([[28, 30], [27, 18]], coal[5]).oval(22, 21, 5, 2, coal[4], 0.5).oval(33, 18, 6, 2, coal[4], -0.5).oval(27, 13, 2, 5, coal[4]).oval(35, 26, 4, 2, coal[4], 0.4), ink);
  for (const [x, y] of [[112, 48], [150, 54], [126, 46], [134, 56], [108, 74], [145, 44], [128, 24], [140, 20], [118, 16], [151, 16]]) p.rect(x, y, 1, 2, y < 30 ? hot : fire);
  return p;
};
