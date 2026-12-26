// Our own: a great organ in an old church, early, with nobody listening yet.
import { Pic, bands, hash } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A tall pipe organ in an old church, its player small at the keys as light falls through a window.';

const ink = '#060606', cream = '#f0e3d2', taupe = '#b0a69a', white = '#fdf6ea', C = ['#060606', '#171412', '#2a2521', '#463e38', '#6b6058', '#8d8278', taupe, '#cfc3b4', cream, white];

/** A front of pipes from x0 to x1. `top(t)` and `mouth(t)` give heights along it, `n` is how many. */
function pipes(l, x0, x1, n, top, mouth, foot, lit = 0) {
  const wide = (x1 - x0) / n;
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n, a = Math.round(x0 + i * wide), b = Math.round(x0 + (i + 1) * wide), y = Math.round(top(t)), m = Math.round(mouth(t)), k = b - a;
    l.rect(a, y, k, foot - y, C[7 - lit]).rect(a, y, 1, foot - y, C[8 - lit]).rect(b - 2, y, 1, foot - y, C[5 - lit]).rect(b - 1, y, 1, foot - y, C[1]);
    if (k > 4) l.rect(a + 1, y, 1, foot - y, C[9 - lit]);
    l.rect(a, y, k - 1, 1, C[4]).rect(a, m, k - 1, 2, C[2]).rect(a, m + 2, k - 1, 1, C[9 - lit]);
    // The foot of a pipe runs to a point.
    for (let y2 = foot - 6; y2 < foot; y2++) { const cut = Math.floor((y2 - foot + 7) * (k - 2) / 14); l.rect(a, y2, cut, 1, C[1]).rect(b - 1 - cut, y2, cut + 1, 1, C[1]); }
  }
}

export default (w, h) => {
  const p = new Pic(w, h, bands([C[2], C[3], C[3], C[2]], (x, y) => y / 90, { soft: 0.5 }));
  // Stone blocks, and the vault above.
  for (let y = 2; y < 90; y += 9) for (let x = (y % 2 ? 0 : 9); x < w; x += 18) p.rect(x, y, 1, 8, C[2]).rect(x, y + 8, 18, 1, C[2]);
  for (const [cx, r] of [[92, 104], [226, 38]]) for (const [d, c] of [[0, C[1]], [2, C[5]], [4, C[4]], [6, C[1]]]) p.ring(cx, r > 60 ? 88 : 46, r - d, (r > 60 ? 86 : 44) - d, (x, y) => (y < 60 ? c : null), 0, 2);

  // The window on the right, with a rose at its head, and what comes through it.
  part(p, (l) => l.poly([[206, 72], [206, 34], [212, 20], [226, 10], [240, 20], [246, 34], [246, 72]], cream).each((c, x, y) => (Math.hypot(x - 226, y - 27) < 9 ? white : y > 58 ? C[7] : c)), ink);
  for (const x of [216, 226, 236]) p.rect(x, 36, 1, 36, ink); for (const y of [44, 53, 62]) p.rect(206, y, 41, 1, C[3]); p.ring(226, 27, 9, 9, ink).ring(226, 27, 3, 3, ink); for (let k = 0; k < 8; k++) p.line([[226 + 4 * Math.cos(k * 0.785), 27 + 4 * Math.sin(k * 0.785)], [226 + 8 * Math.cos(k * 0.785), 27 + 8 * Math.sin(k * 0.785)]], ink);
  p.line([[206, 35], [226, 36], [246, 35]], ink).line([[206, 45], [211, 38], [216, 45], [221, 38], [226, 45], [231, 38], [236, 45], [241, 38], [246, 45]], C[4]);

  // The case: dark wood, three towers and the flats between them.
  part(p, (l) => {
    l.poly([[8, 88], [8, 30], [38, 30], [38, 44], [76, 38], [76, 14], [112, 14], [112, 38], [150, 44], [150, 30], [180, 30], [180, 88]], C[1]);
    pipes(l, 11, 36, 5, (t) => 36 - 4 * Math.sin(t * 3.14), (t) => 70 + 4 * Math.sin(t * 3.14), 84);
    pipes(l, 40, 75, 9, (t) => 56 - 10 * t, (t) => 77 - 9 * t, 84, 1);
    pipes(l, 79, 110, 5, (t) => 22 - 5 * Math.sin(t * 3.14), (t) => 66 + 5 * Math.sin(t * 3.14), 84);
    pipes(l, 113, 148, 9, (t) => 46 + 10 * t, (t) => 68 + 9 * t, 84, 1);
    pipes(l, 152, 177, 5, (t) => 36 - 4 * Math.sin(t * 3.14), (t) => 70 + 4 * Math.sin(t * 3.14), 84);
  }, ink);
  // Carved crowns, with a ball or an angel's trumpet on each.
  for (const [x, y, n] of [[23, 30, 34], [94, 14, 40], [165, 30, 34]]) part(p, (l) => { l.rect(x - n / 2, y - 3, n, 4, C[5]).rect(x - n / 2, y - 3, n, 1, C[8]).poly([[x - n / 2 + 3, y - 3], [x - 5, y - 8], [x + 5, y - 8], [x + n / 2 - 3, y - 3]], C[3]); for (let k = -n / 2 + 2; k < n / 2; k += 4) l.rect(x + k, y - 1, 2, 2, C[2]); l.oval(x, y - 10, 2, 2, C[8]); }, ink);
  for (const [a, b, y0, y1] of [[40, 75, 50, 41], [113, 148, 41, 50]]) p.line([[a, y0 - 4], [b, y1 - 4]], C[8]).line([[a, y0 - 3], [b, y1 - 3]], C[5]).line([[a, y0 - 1], [b, y1 - 1]], C[6]);
  for (const [x, y, s] of [[45, 41, 1], [143, 41, -1]]) part(p, (l) => l.curve([[x - s * 4, y + 4], [x + s * 2, y - 2], [x + s * 8, y - 1], [x + s * 6, y + 3]], C[6], 2), ink);

  // The gallery it stands on: panels, a rail, and the keys with their player.
  part(p, (l) => { l.rect(-2, 88, 266, 30, C[2]).rect(-2, 88, 266, 3, C[6]).rect(-2, 88, 266, 1, C[8]).rect(-2, 91, 266, 1, C[1]); for (let x = 4; x < w; x += 32) { l.rect(x, 95, 26, 17, C[1]).rect(x + 1, 96, 25, 16, C[3]).rect(x + 3, 98, 20, 12, C[2]).rect(x + 3, 109, 20, 1, C[5]); l.poly([[x + 13, 99], [x + 18, 104], [x + 13, 109], [x + 8, 104]], C[4]); l.rect(x + 28, 92, 2, 23, C[4]); } }, ink);
  part(p, (l) => l.rect(184, 54, 12, 34, C[3]).rect(184, 54, 12, 1, C[7]).rect(184, 54, 1, 34, C[4]).rect(194, 66, 10, 3, C[4]).rect(194, 71, 13, 3, C[4]).rect(196, 74, 2, 14, C[3]).rect(194, 66, 10, 1, white).rect(194, 71, 13, 1, white).poly([[197, 55], [205, 53], [205, 63], [197, 65]], cream), ink);
  for (const y of [57, 59, 61]) p.line([[199, y], [203, y - 1]], C[4]);
  // The player, on a bench, with a coat over the end of it.
  part(p, (l) => l.rect(212, 79, 22, 3, C[5]).rect(212, 79, 22, 1, C[8]).rect(214, 82, 2, 6, C[3]).rect(230, 82, 2, 6, C[3]), ink);
  part(p, (l) => l.line([[222, 77], [212, 78], [210, 86]], C[2], 4).rect(206, 85, 5, 3, C[1]), C[0]);
  part(p, (l) => l.blob([[217, 62], [224, 60], [229, 66], [229, 79], [217, 80]], C[2]).line([[220, 66], [213, 71], [207, 69]], C[3], 3).oval(205, 69, 1, 1, cream).line([[227, 64], [227, 77]], C[4]).poly([[222, 76], [230, 74], [233, 84], [227, 82]], C[2]), ink);
  part(p, (l) => l.oval(219, 54, 4, 5, C[7]).blob([[217, 48], [224, 48], [227, 53], [225, 60], [221, 57], [221, 52], [216, 51]], C[4]).line([[219, 49], [223, 50]], C[6]), ink); p.rect(216, 53, 1, 2, ink);

  // The light, one shade up from whatever it falls on. It has dust in it.
  const up = (x, y) => { const c = C.indexOf(p.get(x, y)); return c > 0 && c < 8 ? C[c + 1] : null; }, beam = p.layer();
  for (const [a, b] of [[24, 42], [46, 64]]) beam.poly([[204, a], [204, b], [204 - (117 - b) * 1.15, 117], [204 - (117 - a) * 1.15, 117]], (x, y) => (x < 184 || y > 88 ? up(x, y) : null));
  p.put(beam); for (let i = 0; i < 26; i++) { const x = Math.floor(100 + hash(i, 1, 4, 4) * 90), y = Math.floor(30 + hash(i, 2, 4, 4) * 80); if (beam.has(x, y)) p.dot(x, y, cream); }

  // A candle at each end of the rail, and two pigeons who come for the low notes.
  for (const x of [5, 254]) part(p, (l) => l.rect(x - 2, 86, 6, 2, C[6]).rect(x, 74, 2, 12, cream).rect(x, 68, 2, 4, white).dot(x, 67, white), ink);
  for (const [x, y] of [[48, 0], [68, 1]]) { part(p, (l) => l.poly([[x - 11, y + 86], [x - 3, y + 78], [x + 3, y + 77], [x + 5, y + 81], [x + 2, y + 85], [x - 3, y + 86], [x - 10, y + 88]], C[4]).line([[x - 9, y + 85], [x - 1, y + 81]], C[2], 2).oval(x + 4, y + 76, 2, 2, C[5]).rect(x + 7, y + 76, 2, 1, cream), ink); p.dot(x + 5, y + 75, white); }
  return p;
};
