// Our own: half circles in yellow and grey, held up by people who are getting wet anyway.
import { Pic, bands, hash, mix } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A wet grey street full of umbrellas, some of them yellow, and one that the wind has turned inside out.';

const G = ['#2b303b', '#3f4553', '#545a68', '#6c7787', '#8b97a6', '#aab6c2', '#ccd5dd', '#eef2f5'], ink = '#20242d', Y = ['#8a5a22', '#b9822f', '#dda640', '#f7cd5b', '#fbe08f', '#fff3c8'], skin = '#e6b795', dark = '#8d5a43';

export default (w, h) => {
  const p = new Pic(w, h, bands([G[4], G[5], G[5], G[6]], (x, y) => y / 50, { soft: 0.6 })), F = 74;
  // Houses across the street. Their windows have round tops, and most are lit.
  for (let x = -6, i = 0; x < w; i++) {
    const n = 34 + Math.floor(hash(i, 1, 2, 1) * 16), top = 8 + Math.floor(hash(i, 2, 2, 1) * 16), c = [G[4], '#7b8797', G[4], '#9aa5b3'][i % 4];
    p.rect(x, top, n, F - top, c).rect(x - 1, top, n + 2, 2, G[3]).rect(x + n - 1, top, 1, F - top, G[3]); p.rect(x + 6, top - 6, 5, 6, G[3]).rect(x + 5, top - 7, 7, 1, G[2]);
    for (let y = top + 7; y < 48; y += 15) for (let a = x + 5; a < x + n - 8; a += 11) { const on = hash(a, y, 3, 1) > 0.45, t = on ? Y[3] : G[2]; p.oval(a + 3, y + 3, 3, 3, t).rect(a, y + 3, 7, 6, t).rect(a + 3, y, 1, 9, on ? Y[2] : G[3]).rect(a - 1, y + 9, 9, 1, G[6]); }
    // A shop below, with a half round blind.
    const s = i % 2; p.rect(x + 4, 56, n - 9, F - 56, s ? Y[3] : G[2]).rect(x + 4, 56, n - 9, 1, G[2]); if (s) p.rect(x + 4, 66, n - 9, 8, Y[2]).rect(x + 9, 63, 4, 7, G[2]).rect(x + 16, 61, 3, 9, G[3]); p.rect(x + n - 15, 58, 1, 16, G[1]);
    for (let a = x + 3, k = 0; a < x + n - 7; a += 6, k++) p.rect(a, 51, 6, 5, k % 2 ? G[7] : s ? Y[2] : G[3]).rect(a + 1, 56, 4, 1, k % 2 ? G[7] : s ? Y[2] : G[3]);
    x += n;
  }
  // The wet street, with the light of the shops lying in it.
  p.rect(0, F, w, h, bands([G[3], G[3], G[2], G[2]], (x, y) => (y - F) / 40, { soft: 0.5 })).rect(0, F, w, 2, G[5]).rect(0, F + 2, w, 1, G[1]);
  for (let i = 0; i < 30; i++) { const x = hash(i, 1, 6, 1) * w, y = F + 5 + hash(i, 2, 6, 1) * 34, n = 5 + hash(i, 3, 6, 1) * 12; p.rect(Math.round(x), Math.round(y), Math.round(n), 1, i % 3 ? G[4] : G[1]); }

  // A street lamp.
  for (const x of [62]) {
    p.poly([[x + 14, 16], [x + 18, 16], [x + 42, F + 6], [x - 10, F + 6]], (a, b) => mix(p.get(a, b), Y[4], Math.abs(a - x - 16) < (b - 12) * 0.27 ? 0.5 : 0.28)).oval(x + 16, F + 6, 26, 3, Y[4]).oval(x + 16, F + 6, 16, 1, Y[5]);
    part(p, (l) => l.rect(x, 12, 2, 72, G[1]).rect(x - 2, 80, 6, 5, G[1]).curve([[x + 1, 14], [x + 3, 7], [x + 11, 5], [x + 16, 9]], G[1], 2).poly([[x + 10, 14], [x + 13, 9], [x + 19, 9], [x + 22, 14]], G[2]).rect(x + 12, 14, 9, 2, Y[5]), ink);
  }

  // Umbrellas: `y` is the rim. Five panels, each a little darker than the one before, with a wavy edge.
  const top = (l, x, y, r, c) => { for (let v = y - r; v <= y + 1; v++) for (let u = x - r; u <= x + r; u++) { const half = Math.sqrt(Math.max(0, r * r - (v - y) ** 2)), t = half ? (u - x) / half : 9; if (Math.abs(t) > 1) continue; const e = [-1, -0.64, -0.24, 0.24, 0.64, 1], k = e.findIndex((q, i) => t >= q && t <= e[i + 1]), m = (t - e[k]) / (e[k + 1] - e[k]); if (v > y - r * 0.13 * Math.sin(Math.PI * m)) continue; l.dot(u, v, c[Math.max(0, k)]); } for (const t of [-0.64, -0.24, 0.24, 0.64]) l.line(Array.from({ length: 12 }, (_, i) => { const v = (i / 11) * r; return [x + t * Math.sqrt(r * r - v * v), y - v]; }), c[5]); l.rect(x, y - r - 3, 1, 3, ink); };
  const yel = [Y[4], Y[4], Y[3], Y[2], Y[2], Y[1]], pale = [G[7], G[7], G[6], G[5], G[5], G[4]], slate = [G[3], G[3], G[2], G[1], G[1], ink], mid = [G[6], G[5], G[4], G[4], G[3], G[2]];
  // Somebody walking: `k` is the size, `d` the way they go, and [x, foot] where they are.
  const walker = (x, foot, k, d, coat, { face = skin, hair = G[1], hand = [5, 24], boots = ink, step = 5, bag } = {}) => {
    p.oval(x, foot + 1, 9 * k, 1.6 * k, G[1]);
    part(p, (l) => {
      const P = (a, b) => [x + d * a * k, foot - b * k];
      l.line([P(-1, 15), P(-step, 2)], G[1], 3 * k).line([P(1, 15), P(step, 2)], G[2], 3 * k).line([P(-step - 1, 1), P(-step + 1.6, 1)], boots, 2.6 * k).line([P(step - 1, 1), P(step + 1.8, 1)], boots, 2.6 * k);
      l.poly([P(-3.4, 30), P(3.4, 30), P(6, 13), P(-6, 13)], coat[1]).poly([[x + 1.4 * k, foot - 30 * k], [x + 3.4 * k, foot - 30 * k], [x + 6 * k, foot - 13 * k], [x + 2.4 * k, foot - 13 * k]], coat[2]).poly([[x - 3.4 * k, foot - 30 * k], [x - 2 * k, foot - 30 * k], [x - 4 * k, foot - 13 * k], [x - 6 * k, foot - 13 * k]], coat[0]);
      l.oval(...P(0.4, 34.5), 3.6 * k, 4.2 * k, face).poly([P(1.6, 39.4), P(-4, 39), P(-4.4, 32), P(-1.6, 32), P(-0.6, 36.6), P(3, 37.4)], hair); if (k > 0.8) l.dot(...P(2.6, 35), ink);
      l.line([P(0, 28), P(hand[0] - 1, hand[1] - 3), P(...hand)], coat[2], 2.8 * k).oval(...P(...hand), 1.4 * k, 1.4 * k, face);
      if (bag) l.line([P(-1, 28), P(-6, 20)], coat[2], 2.6 * k).rect(Math.round(x - d * 7 * k - 5), Math.round(foot - 19 * k), 10, 8, bag).rect(Math.round(x - d * 7 * k - 5), Math.round(foot - 19 * k), 10, 1, G[6]);
    }, ink);
  };
  const grey = [G[4], G[3], G[2]], wool = [G[6], G[5], G[4]], sun = [Y[4], Y[3], Y[2]], night = [G[3], G[2], G[1]];
  const stick = (x, a, b) => p.rect(x, a, 1, b - a, ink);

  // Far side of the street first, then nearer and nearer.
  walker(106, 84, 0.62, 1, night, { hand: [3, 26] }); stick(108, 48, 69); part(p, (l) => top(l, 108, 58, 13, mid), ink);
  walker(140, 85, 0.62, -1, wool, { hand: [3, 26] }); stick(138, 48, 70); part(p, (l) => top(l, 138, 59, 13, yel), ink);
  walker(166, 95, 0.85, 1, grey, { hand: [4, 26], bag: Y[1], step: 6 }); stick(169, 42, 74); part(p, (l) => top(l, 169, 58, 20, slate), ink);
  // Two who share one.
  walker(20, 107, 1, 1, night, { hand: [7, 27], face: dark, hair: ink }); walker(39, 108, 0.95, 1, wool, { hand: [-2, 27], hair: Y[1], step: 4 });
  stick(28, 44, 82); part(p, (l) => top(l, 28, 66, 29, yel), ink);
  // A duck, who does not see the problem.
  part(p, (l) => l.oval(88, 104, 7, 4, G[7]).poly([[93, 102], [99, 97], [96, 105]], G[6]).oval(82, 97, 3, 3, G[7]).rect(83, 98, 3, 5, G[7]).rect(76, 97, 4, 2, Y[2]).rect(86, 108, 2, 3, Y[2]).rect(91, 108, 2, 3, Y[2]).line([[86, 103], [92, 104]], G[5]), ink).dot(81, 96, ink); p.dot(81, 96, ink);
  // One whose umbrella has given up.
  walker(203, 105, 1, 1, grey, { hand: [7, 36], step: 6, hair: Y[0] });
  p.line([[210, 69], [217, 36]], ink);
  part(p, (l) => { const c = l.layer(); top(c, 217, 60, 19, pale); l.put(c, 0, -21, { over: false, only: () => false }); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const q = c.get(x, y); if (q && q !== ink) l.dot(x + Math.round((y - 50) * 0.18), 84 - y, q); } }, ink);
  // And a child in yellow, in the middle of a puddle on purpose.
  p.oval(238, 109, 20, 4, G[5]).oval(236, 108, 15, 2, G[6]);
  part(p, (l) => l.line([[234, 96], [231, 104]], Y[3], 4).line([[240, 96], [243, 103]], Y[2], 4).poly([[233, 80], [241, 80], [245, 97], [229, 97]], Y[3]).poly([[239, 80], [241, 80], [245, 97], [240, 97]], Y[2]).line([[233, 83], [225, 78]], Y[3], 3).line([[241, 83], [249, 78]], Y[2], 3).oval(224, 77, 1, 1, skin).oval(250, 77, 1, 1, skin).oval(237, 75, 6, 6, Y[3]).oval(236, 76, 4, 4, skin), ink);
  p.dots([[234, 75], [238, 75]], ink).rect(235, 78, 3, 1, Y[0]).rect(229, 101, 4, 1, ink).rect(241, 100, 4, 1, ink);
  for (const [a, b] of [[218, 101], [215, 97], [221, 104], [255, 99], [258, 95], [252, 103], [226, 107], [249, 107]]) p.rect(a, b, 1, 2, G[7]);

  // The rain, all at the same slant.
  for (let i = 0; i < 150; i++) { const x = Math.floor(hash(i, 1, 9, 1) * (w + 20)), y = Math.floor(hash(i, 2, 9, 1) * 112), c = p.get(x, y); if (c && ![ink, skin, dark, ...Y].includes(c)) p.line([[x, y], [x - 1, y + 3]], y > F ? G[4] : G[7]); }
  return p;
};
