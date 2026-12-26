// Our own: a concert a moment before it starts. There is nobody on the stage.
import { Pic, mix, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A stage with one microphone in the spotlight, seen over a crowd that has its light sticks up already.';

const ink = '#0c0d12', black = '#1a1b21', pink = shades('#d81b6a'), cyan = shades('#74cfe2'), sea = shades('#7fa9b4'), lilac = shades('#b49ad2'), white = '#f4fbfd', deck = '#2c2d3a', steel = '#4d5468';

export default (w, h) => {
  // A screen as wide as the stage: diamonds, one inside the other, round the microphone.
  const p = new Pic(w, h, (x, y) => { const d = Math.abs(x - 130) * 0.72 + Math.abs(y - 38); return d < 13 ? pink[4] : d < 15 ? white : d < 22 ? pink[2] : d < 27 ? black : d < 32 ? pink[4] : d < 38 ? '#4a1537' : d < 42 ? black : d < 46 ? lilac[3] : d < 54 ? '#4a1537' : d < 58 ? black : d < 61 ? cyan[3] : d < 72 ? black : d < 76 ? pink[2] : black; });
  for (let x = 46; x < 216; x += 21) p.rect(x, 8, 1, 60, ink); for (const y of [28, 48]) p.rect(46, y, 169, 1, ink);
  p.rect(0, 0, 44, 70, ink).rect(216, 0, 44, 70, ink);

  // Beams from the truss: a clear middle and a dithered edge.
  const bare = p.layer().put(p), beam = (x, a, b, y1, c, k) => p.poly([[x - 1, 9], [x + 2, 9], [b, y1], [a, y1]], (u, v) => { const t = (v - 9) / (y1 - 9), m = x + ((a + b) / 2 - x) * t, half = ((b - a) / 2) * t; return Math.abs(u - m) < half * 0.6 || (u + v) % 2 ? mix(bare.get(u, v) ?? p.get(u, v), c, k) : null; });
  for (const [x, a, b, c] of [[58, 4, 34, cyan[4]], [80, 84, 110, lilac[4]], [104, 30, 58, cyan[4]], [156, 202, 230, lilac[4]], [180, 152, 176, cyan[4]], [202, 226, 256, lilac[4]]]) beam(x, a, b, 68, c, 0.36);
  // The stage itself.
  p.rect(0, 68, w, 24, deck).rect(0, 68, w, 1, sea[3]); for (let x = -40; x < w + 40; x += 26) p.line([[130 + (x - 130) * 0.9, 69], [x, 80]], black);
  p.rect(0, 80, w, 12, black).rect(0, 90, w, 25, ink).rect(0, 80, w, 1, cyan[5]); for (let x = 2; x < w; x += 8) p.rect(x, 83, 6, 3, x % 48 < 24 ? pink[4] : cyan[4]).rect(x, 83, 6, 1, x % 48 < 24 ? pink[6] : white);
  beam(130, 113, 147, 68, white, 0.5); p.oval(130, 73, 24, 4, cyan[5]).oval(130, 73, 21, 3, white);

  // Truss and lamps.
  p.rect(0, 1, w, 8, ink).rect(0, 1, w, 1, steel).rect(0, 7, w, 1, steel); for (let x = 0; x < w; x += 8) p.line([[x, 7], [x + 4, 1]], steel).line([[x + 4, 1], [x + 8, 7]], steel);
  for (const [x, c] of [[58, cyan[5]], [80, lilac[5]], [104, cyan[5]], [130, white], [156, lilac[5]], [180, cyan[5]], [202, lilac[5]]]) part(p, (l) => l.rect(x - 2, 6, 5, 5, steel).rect(x - 3, 11, 7, 2, c), ink);

  // Speakers: a curved hanger of boxes on each side, and two big ones on the floor.
  for (const s of [1, -1]) {
    const X = (x, n = 0) => (s > 0 ? x : w - x - n);
    p.rect(X(22), 0, 1, 12, steel);
    for (let i = 0; i < 6; i++) { const d = Math.round(i * i * 0.35); part(p, (l) => { l.rect(X(10 - d, 28), 10 + i * 7, 28, 6, deck).rect(X(10 - d, 28), 10 + i * 7, 28, 1, sea[4]).rect(X(13 - d, 9), 12 + i * 7, 9, 3, ink).rect(X(26 - d, 9), 12 + i * 7, 9, 3, ink).rect(X(23 - d, 2), 12 + i * 7, 2, 3, i % 2 ? pink[4] : cyan[4]); }, ink); }
    part(p, (l) => { l.rect(X(-2, 38), 56, 38, 24, deck).rect(X(-2, 38), 56, 38, 1, sea[4]); for (const x of [8, 26]) l.oval(X(x), 68, 8, 8, ink).ring(X(x), 68, 7, 7, steel).oval(X(x), 68, 3, 3, steel).dot(X(x) - 1, 67, cyan[5]); }, ink);
  }

  // What the band left there: two keyboards on a stand, drums, a guitar and its amplifier.
  part(p, (l) => { l.line([[66, 74], [88, 58]], steel, 2).line([[88, 74], [66, 58]], steel, 2); for (const [x, y, n] of [[60, 56, 36], [63, 48, 30]]) { l.rect(x, y, n, 5, steel).rect(x, y, n, 1, lilac[5]).rect(x + 2, y + 2, n - 4, 3, white); for (let k = x + 4; k < x + n - 3; k += 3) l.rect(k, y + 2, 1, 2, ink); } }, ink);
  part(p, (l) => l.rect(172, 58, 20, 17, steel).rect(172, 58, 20, 4, sea[4]).rect(174, 64, 16, 9, ink).rect(175, 65, 14, 7, deck).rect(175, 59, 2, 2, pink[4]).rect(179, 59, 2, 2, ink).rect(183, 59, 2, 2, ink), ink);
  part(p, (l) => l.blob([[196, 76], [195, 70], [199, 67], [198, 62], [203, 62], [205, 66], [208, 71], [205, 76]], pink[4]).oval(201, 71, 2, 2, ink).line([[202, 66], [206, 42]], lilac[3], 2).rect(205, 38, 3, 5, lilac[5]).line([[197, 72], [198, 66]], pink[6]), ink);
  part(p, (l) => { l.oval(158, 67, 7, 7, cyan[3]).oval(158, 67, 5, 5, white).oval(158, 67, 2, 2, pink[4]).rect(145, 60, 9, 6, cyan[4]).rect(145, 60, 9, 1, white).rect(161, 58, 8, 6, cyan[4]).rect(161, 58, 8, 1, white); }, ink);
  for (const [x, y, s] of [[143, 52, -1], [172, 48, 1]]) { p.line([[x, y], [x + s * 2, 75]], steel); part(p, (l) => l.line([[x - 6, y + s], [x + 6, y - s]], lilac[5]), ink); }

  // The microphone.
  part(p, (l) => l.rect(130, 48, 1, 25, white).rect(125, 73, 11, 1, white).line([[130, 49], [124, 44]], white).oval(122, 42, 2.4, 2.4, steel).line([[120, 41], [122, 40]], white), ink);

  // The crowd: a far row of heads, then the near one, with arms up and a stick in every second hand.
  const stick = (x, y, lean, long, c, n) => part(p, (l) => { l.poly([[x, y], [x + n, y], [x + n + lean, y - long], [x + lean, y - long]], c[4]); l.poly([[x + 1, y - 1], [x + n - 1, y - 1], [x + n - 1 + lean, y - long + 1], [x + 1 + lean, y - long + 1]], white); }, n > 4 ? c[2] : ink);
  const person = (x, y, r, kind, rim, tone) => part(p, (l) => { l.blob([[x - r * 2, y + 30], [x - r * 1.9, y + r * 1.8], [x - r, y + r * 1.15], [x + r, y + r * 1.15], [x + r * 1.9, y + r * 1.8], [x + r * 2, y + 30]], tone).oval(x, y, r, r * 1.1, tone); if (kind === 1) l.oval(x + 1, y - r * 1.3, r * 0.5, r * 0.45, tone); if (kind === 2) l.poly([[x - r, y - r * 0.4], [x - r, y - r * 1.8], [x - 1, y - r]], tone).poly([[x + r, y - r * 0.4], [x + r, y - r * 1.8], [x + 1, y - r]], tone); if (kind === 3) l.rect(x - r - 1, y - 1, 3, 4, tone).rect(x + r - 1, y - 1, 3, 4, tone); l.rim((c, i, j) => (j < y + r * 2.6 ? rim : c), null); }, ink);
  for (let i = 0; i < 20; i++) { const x = 6 + i * 13 + (i % 3) * 2, y = 93 + ((i * 5) % 4); if (i % 3 !== 1) { p.line([[x + 6, y + 6], [x + 6, y - 5]], ink, 3); stick(x + 5, y - 5, [2, -2, 0, 3][i % 4], 9, [cyan, pink, lilac, cyan][(i * 7) % 4], 3); } person(x, y, 3.6, i % 5 === 0 ? 1 : 0, sea[3], deck); }
  [[8, 0, 102], [32, 2, 105], [57, 1, 101], [82, 0, 104], [108, 3, 102], [133, 0, 105], [159, 1, 102], [184, 2, 104], [210, 0, 101], [234, 3, 104], [256, 0, 102]].forEach(([x, kind, y], i) => {
    if (i % 4 !== 3) { const s = 1, hx = x + 12, hy = y - 10 - (i % 3) * 2; part(p, (l) => l.line([[x + s * 8, y + 12], [hx + s, y], [hx, hy]], black, [6, 5, 4]).oval(hx, hy, 2.4, 2.4, black).rim(() => pink[3], null), ink); stick(hx - 2, hy - 1, [3, -3, 5, 0, -4][i % 5], 15, [pink, cyan, lilac, cyan, pink][i % 5], 5); p.rect(hx - 2, hy - 1, 5, 2, black).rect(hx - 2, hy - 2, 5, 1, pink[4]); }
    person(x, y, 5.4, kind, pink[4], black);
  });
  return p;
};
