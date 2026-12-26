// Our own: plovers who run from every wave, and run back after it.
import { Pic, bands, hash, mix, smooth } from '../kit.mjs';
import { stars } from '../bits.mjs';

export const shows = 'A flock of plump plovers running from the foam at first light, and one who did not look round in time.';

const ink = '#0d1319', night = '#1a2835', dark = '#253746', mid = '#2b556b', blue = '#2f7f9c', sky = '#8fc6e3', ice = '#c9e2ee', white = '#f0f3f4', bill = '#e58a45', slate = '#4a6b80';

/** A plover facing left with its feet at (x, y), `s` times 26 dots long. The pose is its legs: run, stand, peck or flap. */
function plover(p, x, y, s, pose, flip = false, wet = null) {
  const l = p.layer(), f = flip ? -1 : 1, q = (a, b) => [x + a * s * f, y + b * s], Q = (list) => list.map(([a, b]) => q(a, b)), low = pose === 'peck';
  const head = low ? [-14, -9] : pose === 'stand' ? [-7, -24] : [-10, -22];
  // Legs first, so the body sits on them.
  const legs = { run: [[[-2, -8], [-6, -5], [-10, -1]], [[3, -8], [7, -5], [13, -6]]], stand: [[[-1, -8], [-1, 0], [-3, 0]], [[3, -8], [3, 0], [1, 0]]], peck: [[[0, -8], [-1, 0], [-3, 0]], [[4, -8], [5, 0], [3, 0]]], flap: [[[-2, -8], [-5, -4], [-8, -3]], [[3, -8], [5, -3], [2, 0]]] }[pose];
  for (const g of legs) l.line(Q(g), bill, s > 0.9 ? 2 : 1);
  // Body, neck and head in white, then the colours over them.
  l.blob(Q([[-11, -13], [-6, -20], [3, -20], [11, -17], [17, -14], [11, -9], [3, -6], [-6, -7]]), white);
  l.line([q(-5, -14), q(...head)], white, 9 * s).oval(...q(...head), 5.4 * s, 5 * s, white);
  const [hx, hy] = q(...head);
  l.each((c, u, v) => {
    if (c !== white) return c;
    const a = ((u - x) * f) / s, b = (v - y) / s, d = Math.hypot((u - hx) / s, (v - hy) / s), e = ((u - hx) * f) / s, g = (v - hy) / s;
    if (d < 5.9) return g < -2.6 && e > -3 ? slate : g < 0.6 && g > -2.7 && e > -4.6 && e < 5 ? (e < 0 && e > -3 && s > 0.8 && g < -0.4 && g > -2 ? ink : ink) : white;
    if (Math.hypot(a - head[0], b - head[1]) < 9 && a < head[0] + (low ? 8 : 6)) return ink;
    return b < -13.5 - (a + 4) * 0.02 + (a > 8 ? 2 : 0) ? (b < -17.5 ? '#6d93aa' : slate) : b > -9.5 ? ice : white;
  });
  // The wing, its bill and its eye.
  if (pose === 'flap') { l.poly(Q([[-2, -18], [2, -33], [8, -36], [11, -30], [10, -18]]), slate).poly(Q([[4, -30], [8, -36], [11, -30], [10, -22]]), ink).line(Q([[1, -21], [5, -28]]), white, 2 * s); l.poly(Q([[-6, -18], [-14, -30], [-12, -35], [-7, -32], [0, -19]]), slate).poly(Q([[-14, -30], [-12, -35], [-8, -32], [-8, -27]]), ink); } else l.line(Q([[2, -14.5], [9, -12.5], [17, -13]]), ink, s > 0.9 ? 2 : 1).line(Q([[0, -13], [7, -11]]), white);
  l.line([q(head[0] - 5, head[1] + 0.5), q(head[0] - (low ? 7 : 7.6), head[1] + (low ? 3 : 1))], bill, s > 0.8 ? 2 : 1).line([q(head[0] - (low ? 7.6 : 8), head[1] + (low ? 3.6 : 1)), q(head[0] - (low ? 9 : 9.4), head[1] + (low ? 5 : 1.2))], ink);
  if (s > 0.6) l.rect(Math.round(hx - 1.4 * s * f), Math.round(hy - 1.8 * s), 1, 1, white);
  l.outline(ink);
  // What the wet sand gives back of it.
  if (wet) for (let v = 0; v < 26 * s; v++) for (let u = 0; u < p.w; u++) { const c = l.get(u, Math.round(y) - v); if (c && (v * 7) % 5 !== 1) p.dot(u + ((v >> 1) % 2 ? 1 : 0), Math.round(y) + 1 + Math.round(v * 0.8), (a, b) => (wet(a, b) ? mix(c, dark, 0.66) : null)); }
  p.put(l);
}

export default (w, h) => {
  const p = new Pic(w, h, bands([dark, '#28465a', '#2f6c86', '#5fa3c0', sky], (x, y) => y / 27, { soft: 0.35 }));
  stars(p, 26, [ice, white, '#6d93aa'], 3, (x, y) => y < 13);
  for (const [x, y, n] of [[18, 15, 44], [30, 13, 22], [140, 18, 60], [158, 16, 26], [214, 11, 36], [88, 21, 34]]) p.rect(x, y, n, 2, '#3c6a82').rect(x + 3, y + 2, n - 8, 1, '#7fb4cd');
  // A headland with a village on it, not awake yet.
  for (let x = 176; x < w; x++) { const y = Math.round(27 - 11 * Math.min(1, (x - 176) / 50) - 2.4 * Math.sin(x / 7)); p.rect(x, y, 1, 28 - y, dark); }
  for (const [x, y] of [[214, 23], [221, 21], [229, 23], [238, 20], [247, 22]]) p.poly([[x - 1, y], [x + 2, y - 3], [x + 5, y]], ink).rect(x, y, 4, 3, night).dot(x + 1, y + 1, bill);

  // The sea: far swell, then two breakers coming in.
  p.rect(0, 27, w, 60, blue).rect(0, 27, w, 1, sky);
  for (let i = 0; i < 40; i++) { const y = 29 + (i % 5) * 2, x = Math.round(hash(i, 1, 5, 1) * w); p.rect(x, y, 7 + (i % 4) * 5, 1, i % 4 ? mid : sky); }
  const breaker = (y, n, seed) => {
    for (let x = 0; x < w; x++) { const up = n * (0.55 + 0.45 * Math.sin(x / 31 + seed) * Math.sin(x / 12.7 + seed * 2)), top = Math.round(y - up), lip = Math.round(up * 0.45 + 1.5 * Math.abs(Math.sin(x / 4.6 + seed))); p.rect(x, top, 1, y - top + 3, mid).rect(x, top, 1, lip, white).dot(x, top + lip, ice).dot(x, y + 2, sky); if (x % 5 === seed % 5) p.rect(x, top + lip + 1, 1, Math.max(0, y - top - lip), blue); }
  };
  breaker(43, 5, 1); p.rect(0, 46, w, 14, '#2f6c86');
  for (let i = 0; i < 26; i++) p.rect(Math.round(hash(i, 2, 5, 1) * w), 46 + (i % 4) * 2, 6 + (i % 3) * 5, 1, i % 3 ? blue : sky);
  breaker(58, 9, 4);

  // The sheet of foam that is running up the beach, with holes in it like lace, and the wet sand before it.
  const lobe = [[-10, 40, 9], [30, 34, 7], [64, 44, 10], [108, 38, 7], [146, 46, 11], [192, 34, 8], [226, 48, 12]], edge = (x) => { const [a, n, d] = lobe.find(([a, n]) => x < a + n) ?? lobe[6], t = (x - a) / n; return 72 + d * Math.sqrt(Math.max(0, 4 * t * (1 - t))); };
  p.rect(0, 60, w, 55, bands([dark, dark, night, night], (x, y) => (y - 72) / 43, { soft: 0.6 }));
  for (let x = 0; x < w; x++) { const y = Math.round(edge(x)); p.rect(x, 60, 1, y - 60, (u, v) => (v < 63 ? ice : sky)).rect(x, y - 2, 1, 2, white).dot(x, y, slate).dot(x, y + 1, ink); }
  for (let i = 0; i < 74; i++) { const x = hash(i, 3, 5, 1) * w, y = 62 + hash(i, 4, 5, 1) * 17, r = 1.5 + hash(i, 5, 5, 1) * 2.6; if (y + r < edge(x) - 3) p.oval(x, y, r * 1.7, r * 0.75, white).oval(x, y, r * 1.7 - 1.2, r * 0.75 - 0.9, i % 3 ? '#5fa3c0' : blue); }
  // Old lines the last waves left, shells, and small tracks.
  for (let k = 0; k < 2; k++) p.line(smooth([[0, 97 + k * 9], [40, 101 + k * 8], [84, 94 + k * 9], [140, 102 + k * 7], [190, 96 + k * 9], [262, 104 + k * 6]]), '#33495a');
  for (let i = 0; i < 12; i++) p.dots([[34 + i * 9, 107 + (i % 2) * 2], [35 + i * 9, 106 + (i % 2) * 2], [35 + i * 9, 108 + (i % 2) * 2]], ink);

  const wet = (x, y) => y > edge(x) + 1;
  plover(p, 108, 85, 0.62, 'run', false, wet); plover(p, 86, 83, 0.6, 'run', false, wet); plover(p, 148, 79, 0.66, 'stand', true, wet);
  plover(p, 22, 91, 0.95, 'run', false, wet); plover(p, 62, 98, 1.1, 'run', false, wet); plover(p, 131, 103, 1.15, 'peck', false, wet); plover(p, 184, 101, 1.1, 'run', false, wet);
  // The last one is in it up to the knees.
  plover(p, 234, 82, 1.15, 'flap');
  p.oval(234, 82, 13, 2, white).oval(236, 83, 9, 1, ice); for (const [x, y] of [[216, 76], [213, 71], [252, 74], [256, 69], [219, 68]]) p.rect(x, y, 2, 2, white);
  return p;
};
