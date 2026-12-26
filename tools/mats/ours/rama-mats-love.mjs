// Our own: love, as it is counted in tennis. The court is pink and nobody has scored.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A tennis match on a pink court, with hearts on the board where the points should be.';

const P = ['#6e2440', '#a13a5c', '#c94a70', '#e8557f', '#f07f9f', '#f7a3bd', '#fabfd1', '#fbd9e4', '#f6eef0'], ink = '#4a1a33', white = '#fffafb', red = '#d92f5c', skin = ['#f3c3a4', '#b87350', '#8a4f3c', '#e9ab86'], leaf = ['#5f8f86', '#86b3a6', '#a9cfc0'];

const HEART = `
.aa.aa.
abaaaaa
aaaaaaa
.aaaaa.
..aaa..
...a...`;

export default (w, h) => {
  const p = new Pic(w, h, bands([P[7], P[8]], (x, y) => y / 12, { soft: 0.6 })), F = 33;
  // Trees over the stand, then the stand: rows of heads, each row a step lower.
  for (let i = 0; i < 17; i++) { const x = i * 13.4 - 2, r = 7 + hash(i, 1, 1, 1) * 4; p.oval(x, 6, r, r * 0.8, leaf[1]).oval(x - 2, 4, r * 0.6, r * 0.45, leaf[2]).oval(x + 3, 9, r * 0.5, r * 0.3, leaf[0]); }
  p.rect(0, 8, w, 18, P[2]).rect(0, 8, w, 1, P[8]);
  for (let r = 0; r < 3; r++) { const y = 10 + r * 6; p.rect(0, y + 4, w, 2, P[1]); for (let x = 2 + (r % 2) * 3, i = 0; x < w; x += 6, i++) { const a = hash(i, r, 3, 1), c = [P[8], P[6], '#8f6fa8', leaf[1], P[4], '#f3c667'][Math.floor(a * 6)]; if (a > 0.93) continue; p.rect(x, y + 2, 4, 3, c).rect(x + 1, y - 1, 3, 3, skin[Math.floor(hash(i, r, 4, 1) * 4)]).rect(x + 1, y - 2, 3, 1, hash(i, r, 5, 1) > 0.5 ? ink : P[0]); } }
  p.rect(0, 26, w, 7, P[8]).rect(0, 26, w, 1, white).rect(0, 32, w, 1, P[1]); for (let x = 6; x < w; x += 17) p.stamp(x, 27, `
a.a
aaa
.a.`, { a: P[5] });

  // The court from behind one end: further off is narrower.
  p.rect(0, F, w, h, bands([P[4], P[4], P[3]], (x, y) => (y - F) / 54, { soft: 0.4 }));
  const at = (u, v) => { const t = v ** 1.5, y = 37 + t * 46, half = 58 + t * 38; return [104 + u * half, y]; }, court = [at(-1, 0), at(1, 0), at(1, 1), at(-1, 1)];
  p.poly(court, bands([P[6], P[5], P[5]], (x, y) => (y - 37) / 48, { soft: 0.5 }));
  const mark = (a, b, wide = 1) => p.line([at(...a), at(...b)], white, wide);
  mark([-1, 0], [1, 0]); mark([-1, 0], [-1, 1], 2); mark([1, 0], [1, 1], 2); mark([-1, 1], [1, 1], 2); mark([-0.76, 0], [-0.76, 1]); mark([0.76, 0], [0.76, 1]); mark([-0.76, 0.28], [0.76, 0.28]); mark([-0.76, 0.78], [0.76, 0.78]); mark([0, 0.28], [0, 0.78]);

  // Somebody small with a racket. `k` is the size; the points are measured from between their feet.
  const player = (x, y, k, { shirt, dark, face, hair, feet, arm, other, racket, lean = 0 }) => { p.oval(x + 2, y, 9 * k, 1.6 * k, P[2]); part(p, (l) => {
    const Q = ([a, b]) => [x + a * k, y - b * k];
    for (const [i, f] of feet.entries()) l.line([Q([i ? 2 : -2, 13]), Q([(i ? 2 : -2) * 0.4 + f[0] * 0.6, 7]), Q(f)], face, 3 * k).line([Q([f[0] - 1.5, 0.4]), Q([f[0] + 2, 0.4])], white, 2 * k);
    l.line([Q([lean, 24]), Q(other)], face, 2.6 * k); l.poly([Q([lean - 4, 26]), Q([lean + 4, 26]), Q([3.6, 14]), Q([-3.6, 14])], shirt).poly([Q([lean + 1.4, 26]), Q([lean + 4, 26]), Q([3.6, 14]), Q([1, 14])], dark).poly([Q([-3.6, 16]), Q([3.6, 16]), Q([5.6, 9]), Q([-5.6, 9])], white);
    l.line([Q([lean + (arm[0] > 0 ? 3 : -3), 25]), Q(arm)], face, 2.8 * k); l.oval(...Q([lean * 1.3, 31]), 3.6 * k, 4 * k, face).poly([Q([lean * 1.3 - 4, 31]), Q([lean * 1.3 - 4, 36]), Q([lean * 1.3 + 4, 36]), Q([lean * 1.3 + 4, 32.6])], hair);
    l.line([Q(arm), Q([(arm[0] + racket[0]) / 2, (arm[1] + racket[1]) / 2])], P[0], 1.6 * k); l.oval(...Q(racket), 4.4 * k, 5.4 * k, red).oval(...Q(racket), 3 * k, 4 * k, P[8]);
  }, ink); };
  // The far player waits, and the net goes in front of them.
  player(72, 44, 0.62, { shirt: '#8f6fa8', dark: '#6d4f86', face: skin[2], hair: ink, feet: [[-6, 0], [6, 0]], arm: [8, 19], other: [-7, 19], racket: [15, 24] });
  const [nl, ny] = at(-1.1, 0.5), nr = at(1.1, 0.5)[0], N = Math.round(ny);
  p.rect(Math.round(nl), N + 1, Math.round(nr - nl), 1, P[3]);
  for (let x = Math.round(nl); x < nr; x++) for (let y = N - 9; y <= N; y++) if ((x + y) % 4 === 0 || (x - y + 200) % 4 === 0) p.dot(x, y, P[2]);
  p.rect(Math.round(nl), N - 10, Math.round(nr - nl), 2, white).rect(103, N - 9, 2, 10, white);
  for (const x of [nl, nr]) part(p, (l) => l.rect(Math.round(x) - 1, N - 12, 3, 14, P[8]), ink);

  // The umpire up on a chair, who has seen love come to nothing before.
  part(p, (l) => l.line([[184, 41], [179, 70]], P[8], 2).line([[194, 41], [200, 70]], P[8], 2).line([[182, 52], [196, 52]], P[8]).line([[181, 60], [198, 60]], P[8]).rect(182, 38, 15, 3, P[8]).rect(195, 27, 2, 12, P[8]), ink);
  part(p, (l) => l.line([[190, 37], [183, 38], [182, 45]], P[0], 3).poly([[186, 27], [193, 27], [194, 38], [186, 38]], '#8f6fa8').oval(189, 23, 3, 3.4, skin[1]).rect(185, 19, 8, 2, white).rect(183, 21, 5, 1, white).line([[188, 31], [182, 33]], '#6d4f86', 2), ink);
  part(p, (l) => l.poly([[176, 17], [190, 9], [204, 17]], red).poly([[176, 17], [190, 9], [186, 17]], P[4]).poly([[194, 17], [190, 9], [204, 17]], P[1]), ink);

  // The board: two names that nobody can read, and what they have so far.
  part(p, (l) => l.rect(8, 9, 50, 27, ink).rect(9, 10, 48, 25, P[0]).rect(9, 22, 48, 1, P[2]).rect(16, 36, 3, 9, P[8]).rect(47, 36, 3, 9, P[8]), white);
  for (const [y, c] of [[13, '#f3c667'], [25, P[7]]]) { p.rect(12, y + 1, 9, 2, c).rect(12, y + 4, 6, 2, c).stamp(26, y, HEART, { a: P[3], b: P[8] }).stamp(36, y, HEART, { a: P[3], b: P[8] }).stamp(46, y, HEART, { a: P[3], b: P[8] }); }

  // The near player, stretched out for a ball that is already past.
  player(134, 82, 1.05, { shirt: red, dark: '#a81f49', face: skin[0], hair: '#8a4b2f', feet: [[-11, 0], [8, 3]], arm: [12, 31], other: [-10, 22], racket: [18, 38], lean: 2 });
  part(p, (l) => l.line([[131, 47], [127, 49], [125, 55]], '#8a4b2f', 3), ink); p.rect(130, 45, 3, 4, '#8a4b2f').oval(163, 69, 6, 1, P[2]);
  part(p, (l) => l.oval(163, 60, 2, 2, '#e9e36a').dot(162, 59, white), ink); for (const [x, y] of [[154, 54], [148, 50], [143, 47]]) p.rect(x, y, 2, 1, white);
  // A bag, a bottle, and a basket of old balls.
  part(p, (l) => l.blob([[4, 80], [6, 72], [16, 69], [27, 72], [29, 80]], '#8f6fa8').line([[8, 72], [16, 66], [24, 72]], '#6d4f86').rect(12, 74, 9, 1, white), ink); p.stamp(14, 75, HEART, { a: P[5], b: white });
  part(p, (l) => l.rect(33, 71, 4, 9, leaf[2]).rect(33, 69, 4, 2, white), ink);
  part(p, (l) => l.rect(188, 74, 15, 9, P[1]).rect(188, 74, 15, 1, P[4]).rect(188, 78, 15, 1, P[4]).oval(191, 72, 2, 2, '#e9e36a').oval(196, 71, 2, 2, '#e9e36a').oval(200, 72, 2, 2, '#e9e36a'), ink);
  return p;
};
