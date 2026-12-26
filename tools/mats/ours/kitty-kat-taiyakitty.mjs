// Our own: a cat on the counter of a fish cake stall, caught with one in its mouth.
import { Pic, bands, hash, mix, shades, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A calico cat caught on the counter of an evening food stall with a fish shaped cake in its mouth.';

const teal = shades('#7da099'), bun = shades('#dc9468'), rust = shades('#b9653c'), grey = shades('#6a6170'), cream = '#efe4da', milk = '#fbf4ea', dim = '#d3c3bb', ink = '#2b2230', glow = '#ffdc96';
/** Paint only where there is something already. */
const on = (l, draw) => { const t = l.layer(); draw(t); return l.put(t, 0, 0, { only: (x, y) => l.has(x, y) }); };

/** A cake in the shape of a fish, `n` dots long, its head to the right. */
function cake(p, x, y, n, { flip = false, tone = bun, edge = ink, fin = true } = {}) {
  const l = p.layer(), k = n / 40, f = flip ? -1 : 1, at = (a, b) => [x + f * a * k, y + b * k];
  l.blob([at(20, 1), at(13, -8), at(0, -10), at(-10, -4), at(-19, -9), at(-17, 0), at(-19, 9), at(-10, 5), at(0, 10), at(13, 8)], tone[4]);
  if (fin) l.blob([at(4, -9), at(-3, -14), at(-9, -10), at(-6, -6)], tone[4]);
  l.rim((c) => tone[6], (c) => tone[2]);
  if (n > 24) {
    for (const [a, b] of [[2, -4], [2, 3], [-4, -1], [-4, 5], [-4, -7]]) l.curve([at(a, b - 3), at(a - 2.5, b), at(a, b + 3)], tone[2]);
    for (const b of [-4, 0, 4]) l.line([at(-13, b * 0.6), at(-17, b * 1.3)], tone[2]);
    l.curve([at(9, -7), at(6.5, 0), at(9, 7)], tone[1]).rect(...at(13, -3).map(Math.round), 2, 2, ink).line([at(19, 2), at(15, 3)], tone[1]);
  } else l.line([at(8, -5), at(6, 0), at(8, 5)], tone[1]).dot(...at(13, -2), tone[0]).line([at(-1, -4), at(-3, 0), at(-1, 4)], tone[2]);
  if (edge) l.outline(edge);
  p.put(l);
}

export default (w, h) => {
  // The street behind, going dark.
  const p = new Pic(w, h, bands([grey[0], grey[1], teal[1], teal[2]], (x, y) => y / 82, { soft: 0.5 }));
  // Houses over the road, with a few windows lit.
  for (let i = 0; i < 9; i++) { const x = i * 31 - 8, top = 34 + Math.floor(hash(i, 1, 4, 1) * 18); p.rect(x, top, 30, 90, i % 2 ? mix(grey[1], teal[1], 0.4) : grey[1]).rect(x - 1, top, 32, 2, grey[0]); for (let j = 0; j < 4; j++) if (hash(i, j, 2, 9) > 0.35) p.rect(x + 5 + (j % 2) * 12, top + 8 + (j >> 1) * 14, 7, 7, j % 3 ? glow : bun[4]).rect(x + 8 + (j % 2) * 12, top + 8 + (j >> 1) * 14, 1, 7, grey[1]); }

  // Cloth over the front of the stall: five pieces, a fish on every other.
  for (let i = 0; i < 6; i++) part(p, (l) => {
    const x = i * 44 - 3;
    l.poly([[x, 6], [x + 42, 6], [x + 43, 26], [x + 32, 28], [x + 20, 26], [x + 8, 28], [x - 1, 26]], i % 2 ? teal[3] : teal[4]);
    on(l, (t) => { for (const a of [9, 22, 35]) t.line([[x + a, 6], [x + a + 1, 14]], teal[2]); t.rect(x + 40, 6, 4, 24, teal[2]).rect(x, 24, 44, 5, i % 2 ? teal[2] : teal[3]); });
    const c = milk; l.oval(x + 22, 17, 8, 4, c).poly([[x + 15, 17], [x + 8, 12], [x + 8, 22]], c).curve([[x + 26, 14], [x + 25, 17], [x + 26, 20]], teal[2]).dot(x + 28, 16, teal[1]);
  }, ink);
  p.rect(0, 0, w, 7, rust[3]).rect(0, 0, w, 2, rust[5]).rect(0, 7, w, 1, ink);

  // Two round lamps.
  for (const [x, y] of [[104, 41], [222, 34]]) {
    p.line([[x, 8], [x, y - 11]], ink);
    part(p, (l) => { l.oval(x, y, 11, 10, bun[4]).each((c, a, b) => (Math.hypot((a - x) * 0.9, b - y) < 5 ? milk : Math.hypot((a - x) * 0.8, b - y) < 8 ? glow : c)); for (const b of [-6, -2, 2, 6]) l.line([[x - 10, y + b], [x + 10, y + b]], (a, c) => (l.has(a, c) ? bun[3] : null)); l.rect(x - 4, y - 12, 9, 3, grey[1]).rect(x - 4, y + 10, 9, 3, grey[1]); }, ink);
    p.rect(x, y + 14, 1, 5, rust[4]);
  }

  // The counter: its top, then boards.
  p.rect(0, 84, w, 9, bands([bun[5], bun[4]], (x, y) => (y - 84) / 9, { soft: 0.4 })).rect(0, 83, w, 1, ink).rect(0, 93, w, 1, ink).rect(0, 94, w, 30, rust[3]).rect(0, 94, w, 2, rust[1]);
  for (let x = -6; x < w; x += 26) p.rect(x, 94, 1, 30, rust[1]).rect(x + 1, 96, 1, 30, rust[4]);
  for (let i = 0; i < 26; i++) { const x = Math.floor(hash(i, 4, 1, 2) * w), y = 98 + Math.floor(hash(i, 5, 1, 2) * 16); p.rect(x, y, 6 + (i % 5), 1, rust[2]); }

  // The iron, open: a lid that stands up with hollows in it, and a plate with cakes.
  part(p, (l) => { l.poly([[108, 44], [184, 44], [188, 74], [104, 74]], grey[1]).rect(108, 44, 77, 2, grey[4]); for (const [x, y] of [[127, 59], [165, 59]]) cake(l, x, y, 34, { tone: [ink, ink, grey[0], grey[0], grey[0], grey[2], grey[3]], edge: null }); }, ink);
  part(p, (l) => { l.poly([[104, 74], [188, 74], [196, 91], [96, 91]], grey[2]).rect(96, 91, 101, 6, grey[1]).rect(97, 91, 99, 1, grey[4]); }, ink);
  part(p, (l) => l.rect(197, 90, 12, 3, rust[4]).rect(197, 90, 12, 1, rust[6]).rect(84, 90, 12, 3, rust[4]).rect(84, 90, 12, 1, rust[6]), ink);
  for (const x of [118, 146, 174]) p.oval(x, 88, 14, 2, grey[0]);
  for (const x of [118, 146, 174]) cake(p, x, 82, 30);
  // Its steam.
  for (const [x, y, s] of [[124, 72, 1], [146, 70, -1], [168, 73, 1]]) p.curve([[x, y], [x + 4 * s, y - 6], [x - 2 * s, y - 12], [x + 3 * s, y - 18]], cream, [1, 3, 2, 1]);

  // A rack with cakes on end in paper, and a jug of batter.
  part(p, (l) => { l.rect(204, 60, 52, 2, grey[4]); for (const x of [204, 221, 238, 254]) l.rect(x, 60, 2, 24, grey[3]); l.rect(204, 74, 52, 2, grey[4]); }, ink);
  for (const [i, x] of [213, 230, 247].entries()) {
    part(p, (l) => { l.blob([[x - 6, 72], [x - 7, 58], [x - 3, 50], [x + 1, 48], [x + 5, 52], [x + 7, 60], [x + 6, 72]], bun[4]).rim(() => bun[6], () => bun[2]); l.rect(x + 1, 54, 2, 2, ink).curve([[x - 5, 59], [x, 61], [x + 5, 59]], rust[3]); }, ink);
    part(p, (l) => l.poly([[x - 8, 62], [x + 8, 64], [x + 6, 82], [x - 6, 82]], i === 1 ? teal[5] : milk).poly([[x + 3, 64], [x + 8, 64], [x + 6, 82], [x + 3, 82]], i === 1 ? teal[4] : dim).rect(x - 4, 71, 6, 1, rust[4]).rect(x - 4, 74, 4, 1, rust[4]), ink);
  }

  // The cat: tail over the edge, back, chest, legs.
  p.oval(44, 90, 30, 2, rust[3]);
  const cat = part(p, (l) => {
    l.blob([[13, 88], [10, 74], [15, 60], [26, 50], [40, 48], [56, 54], [60, 70], [61, 89], [34, 90]], cream);
    on(l, (t) => t.blob([[4, 82], [8, 56], [22, 44], [34, 50], [30, 62], [20, 68], [16, 82]], bun[4]).blob([[24, 44], [40, 46], [36, 56], [28, 58]], grey[3]).blob([[8, 92], [22, 82], [40, 86], [44, 94], [20, 96]], dim).poly([[56, 60], [64, 60], [64, 94], [57, 94]], dim).blob([[4, 86], [6, 66], [12, 72], [14, 90]], bun[3]));
  }, ink);
  p.curve([[37, 88], [40, 80], [35, 71], [27, 69]], ink).line([[47, 74], [47, 88]], ink).line([[48, 88], [61, 88]], ink);
  p.dots([[52, 87], [56, 87], [41, 88], [44, 88]], ink);
  part(p, (l) => { l.line(smooth([[16, 86], [10, 93], [12, 102], [20, 107], [28, 103]]), bun[4], [7, 6, 6, 5, 4]); l.each((c, x, y) => (x > 23 ? grey[3] : (y > 97 && y < 100) || (x > 15 && x < 18 && y > 100) ? rust[4] : c)); }, ink);
  // Its head, turned to us.
  const face = part(p, (l) => {
    l.poly([[31, 40], [30, 21], [44, 31]], bun[4]).poly([[53, 30], [66, 20], [67, 40]], grey[3]);
    l.blob([[29, 44], [32, 34], [42, 29], [55, 29], [65, 34], [69, 44], [66, 53], [57, 59], [41, 59], [32, 53]], cream);
    on(l, (t) => t.blob([[24, 44], [28, 26], [44, 24], [46, 34], [40, 42], [32, 46]], bun[4]).blob([[54, 24], [72, 24], [72, 46], [64, 44], [57, 36]], grey[3]).blob([[40, 62], [52, 56], [66, 50], [70, 52], [60, 64]], dim));
    l.poly([[33, 35], [33, 26], [39, 31]], rust[4]).poly([[58, 31], [64, 25], [64, 34]], grey[1]);
    for (const x of [46, 49, 52]) l.line([[x, 29], [x, 32]], x === 49 ? bun[3] : rust[4]);
  }, ink);
  // Eyes that look the other way.
  for (const x of [39, 58]) p.oval(x, 43, 4, 3.6, ink).oval(x, 43, 3, 2.8, milk).rect(x + 1, 41, 3, 5, ink).dot(x + 1, 41, milk);
  p.line([[34, 38], [38, 36]], ink).line([[60, 36], [64, 38]], ink);
  cake(p, 50, 60, 44, { fin: false });
  part(p, (l) => l.oval(45, 52, 5, 3.4, milk).oval(53, 52, 5, 3.4, milk), ink);
  p.rect(45, 49, 9, 4, milk).rect(47, 48, 5, 2, rust[4]).rect(48, 50, 3, 1, rust[4]).line([[49, 51], [49, 55]], ink);
  for (const s of [-1, 1]) p.line([[49 + s * 13, 50], [49 + s * 25, 48]], milk).line([[49 + s * 13, 53], [49 + s * 24, 54]], milk);
  return p;
};
