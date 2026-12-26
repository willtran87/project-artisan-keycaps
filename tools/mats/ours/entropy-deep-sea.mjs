// Our own: hermit crabs, who change their keycaps more often than their address.
import { Pic, bands, hash, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'Hermit crabs on the sea floor swapping keycaps for shells, under a drift of pink and teal jellyfish.';

const ink = '#0a0e2e', abyss = '#10154a', deep = '#1a2068', blue = '#232b85', royal = '#13528f', teal = '#1d95b5', foam = '#7fd3df', white = '#d9d8dc', bright = '#f7f4fa', pink = '#b0237f', hot = '#e85cae', blush = '#ffb0d8', wine = '#6b1a63';
const PALE = ['#6f6e92', '#8f8eae', '#acabc2', '#c3c2d0', white, bright], ROSE = [wine, '#8a1f70', pink, '#c93b92', hot, blush], AQUA = ['#0d4a75', royal, '#1878a3', teal, '#4fb9cd', foam], skin = ['#8a3a5a', '#c2607a', '#ee9a94', '#ffd0bd'];

/** A keycap, `n` dots wide at its foot, turned about the middle of that foot at (x, y). */
function cap(p, x, y, n, turn, t, mark) {
  const q = (a, b) => [x + n * (a * Math.cos(turn) - b * Math.sin(turn)), y + n * (a * Math.sin(turn) + b * Math.cos(turn))], Q = (...l) => l.map(([a, b]) => q(a, b));
  part(p, (l) => {
    l.poly(Q([-0.5, 0], [0.5, 0], [0.35, -0.84], [-0.35, -0.84]), t[1]).poly(Q([-0.5, 0], [-0.35, -0.84], [-0.29, -0.8], [-0.31, -0.36]), t[3]).poly(Q([0.5, 0], [0.35, -0.84], [0.29, -0.8], [0.31, -0.36]), t[0]);
    l.poly(Q([-0.5, 0], [0.5, 0], [0.31, -0.36], [-0.31, -0.36]), t[2]).poly(Q([-0.31, -0.36], [0.31, -0.36], [0.29, -0.8], [-0.29, -0.8]), t[5]).poly(Q([-0.25, -0.41], [0.25, -0.41], [0.24, -0.76], [-0.24, -0.76]), t[4]);
    for (const [a, b] of mark) l.line([q(...a), q(...b)], t[0], n > 30 ? 2 : 1);
  }, ink);
}

const BARS = [[[-0.14, -0.68], [0.02, -0.68]], [[-0.14, -0.6], [0.06, -0.6]]], ARROW = [[[-0.14, -0.6], [0.14, -0.6]], [[0.14, -0.6], [0.04, -0.68]], [[0.14, -0.6], [0.04, -0.52]]], PLUS = [[[-0.1, -0.6], [0.1, -0.6]], [[0, -0.7], [0, -0.5]]], RING = [[[-0.08, -0.68], [0.08, -0.68]], [[0.08, -0.68], [0.08, -0.52]], [[0.08, -0.52], [-0.08, -0.52]], [[-0.08, -0.52], [-0.08, -0.68]]];

/** A hermit crab from the front with its feet at (x, y). `wear` draws what it has on its back, between its legs and its face. */
function crab(p, x, y, s, wear, look = 1) {
  const q = (a, b) => [x + a * s, y + b * s], Q = (...l) => l.map(([a, b]) => q(a, b)), at = (a, b) => q(a, b).map(Math.round), eye = 4;
  part(p, (l) => { for (const f of [-1, 1]) for (const [a, b, c] of [[13, 15, 18], [17, 14, 25], [20, 11, 31]]) l.line(Q([f * 5, -8], [f * a, -b], [f * c, 0]), skin[1], [4 * s, 3 * s, 1]); }, ink);
  wear();
  part(p, (l) => l.blob(Q([-9, -8], [-5, -13], [5, -13], [9, -8], [6, -2], [-6, -2]), skin[2]).rim(() => skin[3], () => skin[1]), ink);
  for (const f of [-1, 1]) { p.line(Q([f * 2, -11], [f * 9, -18], [f * 17, -19]), skin[1]); part(p, (l) => l.line(Q([f * 3, -12], [f * 4.5, -20]), skin[2], 2), ink); const [u, v] = at(f * 4.5, -22); part(p, (l) => l.rect(u - 2, v - 2, eye, eye, bright), ink); p.rect(u - 2 + (look > 0 ? eye - 2 : 0), v - 1, 2, 2, ink); }
  p.line(Q([-2, -6], [0, -5], [2, -6]), ink);
  // One claw is always bigger than the other.
  for (const [f, r] of [[-1, 7], [1, 5]]) { part(p, (l) => l.line(Q([f * 7, -6], [f * 11, -5]), skin[1], 3 * s).oval(...q(f * (9 + r * 0.7), -6), r * s, r * 0.8 * s, skin[2]).rim(() => skin[3], () => skin[1]), ink); p.line(Q([f * (9 + r * 0.4), -6 - r * 0.9], [f * (9 + r * 0.8), -6]), ink, s > 1 ? 2 : 1); }
}

/** A jellyfish; `drift` is how far the current pulls its arms aside. */
function jelly(p, x, y, r, t, drift, near = true) {
  const arm = (a, n, c, wide, k) => p.line(smooth([[x + a * r, y], [x + a * r + drift * 0.15 + 2 * Math.sin(k), y + n * 0.3], [x + a * r + drift * 0.5 - 2 * Math.sin(k), y + n * 0.65], [x + a * r + drift, y + n]]), c, wide);
  for (let i = 0; i < 7; i++) arm(-0.84 + i * 0.28, r * (2 + (i % 3) * 0.5), t[i % 2 ? 2 : 3], 1, i);
  if (near) for (let i = 0; i < 3; i++) arm(-0.36 + i * 0.36, r * 1.9, t[i === 1 ? 4 : 3], [r * 0.3, r * 0.16, 1], i * 2);
  part(p, (l) => {
    l.poly([...smooth([[x - r, y + r * 0.1], [x - r * 0.88, y - r * 0.5], [x - r * 0.4, y - r * 0.88], [x + r * 0.4, y - r * 0.88], [x + r * 0.88, y - r * 0.5], [x + r, y + r * 0.1]]), ...Array.from({ length: 9 }, (_, i) => [x + r - (i / 8) * 2 * r, y + (i % 2 ? r * 0.02 : r * 0.24)])], t[2]);
    l.each((c, u, v) => { const a = (u - x) / r, b = (v - y) / r; return Math.hypot(a + 0.35, b + 0.52) < 0.2 ? t[5] : Math.hypot(a, b * 1.1 + 0.1) < 0.45 && b < 0.02 ? t[4] : a > 0.5 ? t[1] : v > y ? t[4] : a < -0.55 ? t[3] : c; });
  }, near ? ink : null);
}

export default (w, h) => {
  const p = new Pic(w, h, bands([blue, blue, deep, deep, abyss], (x, y) => y / 96 + 0.05 * Math.sin(x / 40), { soft: 0.5 }));
  // The current: long torn streaks, all going the same way.
  for (let i = 0; i < 30; i++) { const x = hash(i, 1, 9, 2) * 300 - 30, y = 4 + hash(i, 2, 9, 2) * 74, n = 20 + hash(i, 3, 9, 2) * 46, c = [royal, '#2f3aa0', royal, wine, '#1a6a9c'][i % 5]; p.line([[x, y], [x + n * 0.5, y - 2], [x + n, y - 1]], c, [1, i % 3 ? 1.4 : 2.6, 1]); }
  jelly(p, 104, 16, 6, [abyss, deep, royal, royal, '#1a6a9c', teal], -9, false); jelly(p, 172, 13, 5, [abyss, deep, wine, wine, '#8a1f70', pink], -8, false); jelly(p, 146, 30, 7, [abyss, deep, royal, royal, '#1a6a9c', teal], -12, false);

  // Old chimneys on the floor, smoking, a long way back.
  for (const [x, n] of [[88, 22], [97, 32], [163, 27], [173, 18]]) { p.poly([[x - 5, 88], [x - 2, 88 - n], [x + 2, 88 - n], [x + 6, 88]], abyss).line([[x - 4, 87], [x - 2, 89 - n]], royal); p.curve([[x, 86 - n], [x - 3, 80 - n], [x + 2, 74 - n], [x - 5, 66 - n]], '#2f3aa0', [2, 4, 6]); }
  // The floor.
  const floor = (x, k) => 84 + k * 9 + 3 * Math.sin(x / 24 + k * 2) + 1.4 * Math.sin(x / 9 + k);
  for (let k = 0; k < 3; k++) for (let x = 0; x < w; x++) { const y = Math.round(floor(x, k)); p.rect(x, y, 1, h, [abyss, deep, blue][k]).dot(x, y, [royal, teal, teal][k]); }
  for (let i = 0; i < 32; i++) { const x = Math.round(hash(i, 5, 9, 2) * w), y = 106 + (i % 3) * 3; p.rect(x, y, 3 + (i % 3), 1, i % 4 ? '#2f3aa0' : royal); }

  jelly(p, 32, 26, 17, ROSE, -16); jelly(p, 226, 22, 14, AQUA, -14); jelly(p, 74, 40, 8, AQUA, -10);

  // Coral, and tube worms with their heads out.
  const coral = (x, y, n, turn, c, wide) => { const a = [x + n * Math.cos(turn), y + n * Math.sin(turn)]; p.line([[x, y], a], ink, wide + 2); if (n > 4) for (const d of [-0.5, 0.45]) coral(...a, n * 0.72, turn + d, c, Math.max(1, wide - 0.8)); p.line([[x, y], a], c, wide); };
  coral(200, 92, 9, -1.7, pink, 3); coral(5, 95, 10, -1.35, teal, 3); coral(84, 90, 7, -1.6, pink, 2.4);
  for (const [x, y, n] of [[246, 93, 12], [251, 94, 17], [10, 94, 10]]) part(p, (l) => l.rect(x, y - n, 3, n, white).rect(x + 2, y - n, 1, n, PALE[1]).oval(x + 1, y - n - 2, 2, 3, hot), ink);

  // The queue, big to small: each one waits for the cap in front to come free.
  p.oval(48, 109, 40, 3, abyss); crab(p, 48, 109, 1.3, () => cap(p, 49, 102, 44, -0.13, PALE, BARS));
  p.oval(119, 107, 29, 2, abyss); crab(p, 119, 107, 0.95, () => cap(p, 120, 102, 31, 0.1, AQUA, ARROW));
  // This one is between two caps, and would rather you did not look.
  p.oval(175, 106, 24, 2, abyss); crab(p, 174, 106, 0.8, () => { part(p, (l) => l.line(smooth([[176, 96], [186, 88], [186, 78], [177, 75], [173, 81], [178, 84]]), skin[2], [12, 11, 8, 6, 4, 2]).rim(() => skin[3], () => skin[1]), ink); for (const [x, y] of [[182, 90], [186, 83], [183, 77]]) p.curve([[x - 3, y - 2], [x, y], [x + 2, y + 3]], skin[1]); });
  p.oval(226, 108, 25, 2, abyss); cap(p, 224, 107, 36, 0.1, ROSE, PLUS);
  // Small bubbles, going up.
  for (const [x, y, r] of [[94, 74, 1], [97, 66, 2], [92, 58, 1], [196, 66, 2], [199, 57, 1], [194, 50, 1], [146, 74, 1], [144, 66, 2]]) p.ring(x, y, r, r, foam);
  return p;
};
