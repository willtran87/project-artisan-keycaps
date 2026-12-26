// Our own: the lift hall of a grand hotel. The one lift that is here has been taken.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A green and gold hotel hall with herons on the lift doors, and a small dog going up with the luggage.';

const ink = '#0b1f1a', night = '#0e3a30', deep = '#0f5a45', moss = '#2f5733', leaf = '#4a7a4c', fresh = '#7ba063', gold = ['#4f3f1c', '#7d6830', '#a18a45', '#b8a257', '#c9b46a', '#dfd08c', '#f3eab8'], cream = '#fbf4d3', rust = shades('#a8573d'), fur = '#f1e6cc';
const { abs, cos, floor, hypot, PI, round, sin } = Math;

export default (w, h) => {
  const p = new Pic(w, h, night);
  // The wall: tall marble slabs with veins in them, and thin gold between.
  for (let i = 0; i < 11; i++) p.rect(i * 26 - 13, 0, 26, 100, i % 2 ? deep : '#0d4c3b');
  for (let i = 0; i < 26; i++) { const x = hash(i, 1, 5, 5) * w, y = 14 + hash(i, 2, 5, 5) * 70, s = i % 2 ? 1 : -1; p.curve([[x, y], [x + 5 * s, y + 5], [x + 6 * s, y + 11], [x + 12 * s, y + 17]], i % 3 ? moss : '#1c6e56'); }
  for (let i = 0; i < 11; i++) p.rect(i * 26 - 13, 0, 1, 100, gold[1]);
  // The ceiling comes down in steps, with a zigzag along it.
  p.rect(0, 0, w, 8, ink).rect(0, 7, w, 1, gold[4]).rect(0, 5, w, 1, gold[2]).rect(0, 9, w, 1, gold[1]);
  for (let x = 0; x < w; x++) { const t = abs((x % 8) - 4); p.dot(x, t, gold[4]); }

  // Light from two wall lamps, first the glow and then the lamps, each a stack of glass.
  for (const x of [98, 161]) {
    for (let y = 10; y < 60; y++) for (let u = -16; u <= 16; u++) { const k = abs(u) / (3 + (60 - y) * 0.26); if (k < 1 && (k < 0.6 || (x + u + y) % 2)) p.dot(x + u, y, { [deep]: '#2c7a5c', '#0d4c3b': '#1c6e56', [moss]: leaf, '#1c6e56': '#2c7a5c' }[p.get(x + u, y)] ?? null); }
    part(p, (l) => { for (const [i, [n, y]] of [[9, 52], [7, 56], [5, 60], [3, 64]].entries()) l.poly([[x - n, y], [x + n + 1, y], [x + n - 1, y + 4], [x - n + 2, y + 4]], i % 2 ? gold[6] : cream).rect(x - n, y, n * 2 + 1, 1, '#ffffff'); l.rect(x - 1, 68, 3, 8, gold[4]).rect(x + 1, 68, 1, 8, gold[2]); }, ink);
  }

  // The floor: long diamonds towards you, polished.
  p.rect(0, 100, w, 20, night).rect(0, 100, w, 1, gold[4]).rect(0, 101, w, 1, ink);
  for (let y = 102; y < h; y++) for (let x = 0; x < w; x++) { const z = 60 / (y - 84), u = (x - 129.5) * z / 62, v = z * 1.35 + 0.35, a = abs(((u % 2) + 2) % 2 - 1), b = abs(((v % 2) + 2) % 2 - 1); p.dot(x, y, a + b < 0.42 ? gold[4] : a + b < 0.62 ? ink : a + b < 1 ? leaf : a + b < 1.18 ? gold[2] : moss); }

  // A lift: stepped frame, a half dial with a hand, and what is in it.
  const lift = (cx, turn, inside) => {
    part(p, (l) => { for (const [i, c] of [[0, gold[2]], [1, ink], [2, gold[4]], [3, night], [5, gold[5]]]) l.rect(cx - 41 + i, round(24 + i * 1.5), 83 - i * 2, 101 - round(24 + i * 1.5), c); l.poly([[cx - 26, 26], [cx - 20, 18], [cx + 21, 18], [cx + 27, 26]], gold[2]); }, ink);
    part(p, (l) => l.oval(cx, 26, 19, 17, (x, y) => (y > 26 ? null : gold[4])).oval(cx, 26, 16, 14, (x, y) => (y > 26 ? null : cream)), ink);
    for (let i = 0; i <= 8; i++) { const a = PI + (i / 8) * PI; p.line([[cx + cos(a) * 12, 26 + sin(a) * 10.5], [cx + cos(a) * 15, 26 + sin(a) * 13]], i % 4 ? gold[2] : ink); }
    p.line([[cx, 25], [cx + cos(turn) * 11, 25 + sin(turn) * 9.5]], rust[3]).rect(cx - 1, 24, 3, 3, ink);
    p.rect(cx - 34, 33, 69, 67, ink); inside(cx - 33, 34, 67, 66);
  };
  // The left one is shut. Two herons stand on its doors under a rising sun.
  lift(46, PI * 1.82, (x0, y0, n, high) => {
    const door = p.layer().rect(x0, y0, 33, high, (x, y) => { const dx = x - (x0 + 33.5), dy = y - (y0 + 30), a = Math.atan2(-dy, -dx) / (PI / 22), r = hypot(dx, dy); return r < 9 ? gold[6] : r < 11 ? gold[1] : dy < 8 && floor(a + 40) % 2 ? gold[3] : gold[4]; });
    // Water and reeds, then the bird.
    for (let k = 0; k < 4; k++) for (let x = x0; x < x0 + 33; x++) door.dot(x, y0 + 52 + k * 4 + round(sin(x / 2.6 + k) * 0.9), k % 2 ? deep : moss);
    for (const [x, t, lean] of [[2, 26, 2], [5, 14, 3], [9, 32, 1], [29, 36, -2], [31, 24, -1]]) { door.curve([[x0 + x, y0 + 60], [x0 + x + lean * 0.3, y0 + 44], [x0 + x + lean, y0 + t]], moss, [2, 1]); if (t < 30) door.rect(x0 + x + lean - 1, y0 + t - 5, 2, 6, gold[0]); }
    const bird = door.layer().blob([[x0 + 9, y0 + 40], [x0 + 12, y0 + 32], [x0 + 19, y0 + 28], [x0 + 24, y0 + 30], [x0 + 25, y0 + 35], [x0 + 18, y0 + 40], [x0 + 6, y0 + 46]], deep).curve([[x0 + 22, y0 + 32], [x0 + 26, y0 + 26], [x0 + 20, y0 + 20], [x0 + 21, y0 + 13], [x0 + 24, y0 + 12]], deep, [5, 3, 3, 3]).oval(x0 + 23, y0 + 12, 2, 1.6, deep).line([[x0 + 25, y0 + 12], [x0 + 31, y0 + 14]], gold[0]).line([[x0 + 21, y0 + 11], [x0 + 15, y0 + 9]], deep).line([[x0 + 17, y0 + 40], [x0 + 17, y0 + 56]], gold[0]).line([[x0 + 20, y0 + 39], [x0 + 22, y0 + 47], [x0 + 20, y0 + 56]], gold[0]);
    for (const k of [0, 1, 2]) bird.curve([[x0 + 11 + k, y0 + 41 - k * 3], [x0 + 16 + k, y0 + 39 - k * 3], [x0 + 21 + k, y0 + 34 - k * 2]], fresh); bird.dot(x0 + 24, y0 + 11, cream); door.put(bird);
    p.put(door); for (let y = y0; y < y0 + high; y++) for (let x = 0; x < 33; x++) p.dot(x0 + n - 1 - x, y, door.get(x0 + x, y));
    p.rect(x0 + 33, y0, 1, high, ink).rect(x0 + 32, y0, 1, high, gold[6]).rect(x0 + 34, y0, 1, high, gold[2]).rect(x0, y0 + high - 2, n, 2, gold[1]).rect(x0 + 30, y0 + 44, 1, 7, cream).rect(x0 + 36, y0 + 44, 1, 7, cream);
  });
  // The right one is open: a mirror, a rail, a lamp, a trunk, two cases, a hat box and the dog.
  lift(213, PI * 1.05, (x0, y0, n, high) => {
    p.rect(x0, y0, n, high, bands([gold[5], gold[4], gold[3], gold[2]], (x, y) => (y - y0) / 60 + abs(x - x0 - 33) * 0.004, { soft: 0.6 }));
    p.rect(x0 + 9, y0 + 7, 49, 32, gold[1]).rect(x0 + 10, y0 + 8, 47, 30, '#8fb88f').poly([[x0 + 10, y0 + 38], [x0 + 24, y0 + 8], [x0 + 32, y0 + 8], [x0 + 18, y0 + 38]], '#b5d1a8').poly([[x0 + 36, y0 + 38], [x0 + 50, y0 + 8], [x0 + 53, y0 + 8], [x0 + 39, y0 + 38]], '#b5d1a8');
    p.rect(x0 + 24, y0, 19, 3, cream).rect(x0 + 27, y0 + 3, 13, 2, gold[6]).rect(x0, y0 + 43, n, 2, gold[6]).rect(x0, y0 + 45, n, 1, gold[1]).rect(x0, y0 + 60, n, 6, rust[2]).rect(x0, y0 + 60, n, 1, rust[4]);
    // The doors, pushed back to the sides.
    for (const [x, s] of [[x0, 1], [x0 + n - 5, 0]]) p.rect(x, y0, 5, high, gold[4]).rect(x + (s ? 4 : 0), y0, 1, high, ink).rect(x + (s ? 0 : 4), y0, 1, high, gold[1]);
    const box = (x, y, a, b, c, trim) => part(p, (l) => { l.rect(x, y, a, b, c[4]).rect(x, y, a, 1, c[6]).rect(x, y + b - 2, a, 2, c[2]).rect(x + a - 2, y + 1, 2, b - 1, c[2]); for (const t of [0.2, 0.75]) l.rect(x + round(a * t), y, 2, b, trim); }, ink);
    box(x0 + 11, y0 + 46, 33, 19, shades('#5d7f5a'), gold[4]); p.rect(x0 + 26, y0 + 53, 4, 4, gold[6]).rect(x0 + 27, y0 + 55, 2, 2, ink);
    box(x0 + 15, y0 + 36, 25, 10, rust, gold[3]);
    part(p, (l) => l.rect(x0 + 47, y0 + 51, 13, 14, cream).rect(x0 + 57, y0 + 51, 3, 14, gold[5]).rect(x0 + 46, y0 + 48, 15, 4, deep).rect(x0 + 46, y0 + 48, 15, 1, fresh).line([[x0 + 49, y0 + 48], [x0 + 53, y0 + 42], [x0 + 58, y0 + 48]], rust[3]), ink);
    for (let k = 0; k < 4; k++) p.rect(x0 + 48 + k * 3, y0 + 53, 1, 11, k < 3 ? fresh : gold[3]);
    // The dog. It knows which floor.
    const X = x0 + 27, Y = y0 + 35;
    part(p, (l) => l.blob([[X - 6, Y], [X - 6, Y - 9], [X - 1, Y - 14], [X + 5, Y - 9], [X + 6, Y]], fur).rect(X + 6, Y - 5, 2, 3, fur).oval(X - 1, Y - 17, 6, 5, fur).blob([[X - 8, Y - 21], [X - 4, Y - 22], [X - 4, Y - 15], [X - 7, Y - 12], [X - 9, Y - 16]], rust[2]).blob([[X + 2, Y - 22], [X + 6, Y - 21], [X + 7, Y - 16], [X + 5, Y - 12], [X + 2, Y - 15]], rust[2]).each((c, x, y) => (c === fur && x > X + 3 && y > Y - 12 ? gold[5] : c)), ink);
    p.rect(X - 4, Y - 18, 1, 2, ink).rect(X + 1, Y - 18, 1, 2, ink).rect(X - 2, Y - 15, 2, 2, ink).line([[X - 5, Y - 11], [X + 4, Y - 11]], deep, 2).dot(X, Y - 9, gold[6]).rect(X - 1, Y - 4, 1, 4, ink);
  });

  // Between them: a clock with rays, and a sofa in steps.
  part(p, (l) => { for (let i = 0; i < 24; i++) { const a = (i / 24) * 2 * PI, r = i % 2 ? 17 : 23, k = 0.075; l.poly([[130 + cos(a - k) * 9, 33 + sin(a - k) * 9], [130 + cos(a) * r, 33 + sin(a) * r], [130 + cos(a + k) * 9, 33 + sin(a + k) * 9]], i % 2 ? gold[2] : gold[4]).line([[130 + cos(a) * 9, 33 + sin(a) * 9], [130 + cos(a) * r, 33 + sin(a) * r]], i % 2 ? gold[3] : gold[5]); } l.oval(130, 33, 12, 12, gold[5]).oval(130, 33, 10, 10, night); }, ink);
  for (let i = 0; i < 12; i++) { const a = (i / 12) * 2 * PI; p.rect(round(130 + cos(a) * 8), round(33 + sin(a) * 8), 1, 1, i % 3 ? gold[4] : cream); }
  p.line([[130, 33], [130, 27]], cream).line([[130, 33], [134, 35]], cream).dot(130, 33, gold[5]);
  p.rect(98, 104, 65, 2, ink);
  part(p, (l) => {
    for (const [x, y, n] of [[104, 74, 53], [110, 69, 41], [117, 65, 27]]) l.rect(x, y, n, 26, leaf).rect(x, y, n, 1, fresh);
    for (let x = 108; x < 156; x += 5) l.rect(x, x > 116 && x < 143 ? 67 : x > 109 && x < 150 ? 71 : 76, 1, 18, moss);
    l.rect(104, 89, 53, 7, fresh).rect(104, 89, 53, 1, '#a5c283').rect(104, 95, 53, 7, moss).rect(130, 90, 1, 6, moss);
    for (const x of [96, 154]) l.rect(x, 82, 11, 20, leaf).rect(x, 82, 11, 2, fresh).rect(x + 2, 86, 7, 1, gold[4]).rect(x + 2, 89, 7, 1, gold[4]).rect(x + 2, 92, 7, 1, gold[4]).rect(x + 9, 84, 2, 18, moss);
    l.rect(97, 102, 4, 2, gold[3]).rect(160, 102, 4, 2, gold[3]);
  }, ink);
  part(p, (l) => l.poly([[118, 78], [127, 80], [125, 89], [116, 87]], gold[5]).line([[118, 78], [125, 89]], rust[3]).line([[127, 80], [116, 87]], rust[3]), ink);

  // Palms in stepped pots at the far edges.
  for (const [x, s] of [[2, 1], [257, -1]]) {
    part(p, (l) => { for (const [a, b, d, c] of [[15, -26, 12, moss], [10, -38, 10, leaf], [3, -44, 6, fresh], [-8, -36, 10, leaf]]) { const at = (t) => [x + s * a * t, 86 + b * t + d * t * t * 1.6]; for (let i = 2; i <= 14; i++) { const [u, v] = at(i / 14), r = 5.5 * sin(PI * (i / 14) * 0.85 + 0.3); l.rect(round(u), round(v), 1, Math.max(1, round(i % 3 ? r : r * 0.4)), c); } l.line([at(0), at(0.25), at(0.5), at(0.75), at(1)], c === fresh ? '#a5c283' : fresh); } }, ink);
    part(p, (l) => l.rect(x - 8, 86, 17, 6, gold[5]).rect(x - 6, 92, 13, 10, gold[4]).rect(x - 8, 102, 17, 3, gold[3]).rect(x - 8, 86, 17, 1, gold[6]).rect(x - 6, 95, 13, 1, deep).rect(x - 6, 98, 13, 1, deep).rect(x + 5, 92, 2, 10, gold[2]), ink);
  }
  return p;
};
