// Our own: a laboratory after hours, where an anvil floats in a tank of mercury, as anvils do.
import { Pic, bands } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'An anvil and a paper boat floating in a tank of mercury under a strip light, and a mouse with a bead of it.';

const ink = '#0d0e0e', g = ['#161817', '#1f2120', '#2b2e2d', '#3b3e3d', '#525554', '#6b6d6c', '#8c8f8e', '#aeb0af', '#cbcdcc', '#e5e6e6', '#fcfefe'], glass = ['#33403f', '#4c5d5c', '#8ea5a3'], pink = '#d8a3a0', brass = ['#7a6238', '#c1a05c'];
const { abs, floor, hypot, round, sin } = Math;

/** How a drop of quicksilver looks: a light sky, a dark line where the room is, and the bench below it. */
const silver = [g[10], g[9], g[8], g[7], g[5], g[2], g[3], g[6], g[8], g[9]];
const drop = (p, x, y, rx, ry) => part(p, (l) => l.oval(x, y, rx, ry, (u, v) => { const t = (v - y + ry) / (2 * ry) - 0.1 * (1 - ((u - x) / rx) ** 2) + 0.05; return silver[Math.max(0, Math.min(9, floor(t * 10)))]; }).rect(x - rx * 0.5, y - ry * 0.62, Math.max(1, rx * 0.5), 1, g[10]), ink);

export default (w, h) => {
  // The wall: tiles, brighter under the lamp.
  const p = new Pic(w, h, (x, y) => { const d = hypot(Math.max(0, abs(x - 120) - 62) * 0.8, y - 10) / 18, k = 4.2 - d, t = Math.max(1, Math.min(4, k)), n = floor(t) + (t % 1 > 0.7 && (x + y) % 2 ? 1 : 0); return g[Math.max(0, n - (y % 13 === 5 || (x + 4) % 17 === 0 ? 1 : 0))]; });

  // The strip light, on two chains. One end has begun to go.
  for (const x of [66, 174]) for (let y = 0; y < 6; y++) p.dot(x + (y % 2), y, g[7]);
  part(p, (l) => l.rect(52, 5, 136, 4, g[6]).rect(52, 5, 136, 1, g[8]).rect(54, 9, 132, 5, g[10]).rect(54, 13, 132, 1, g[9]).rect(52, 8, 5, 7, g[5]).rect(183, 8, 5, 7, g[5]).rect(172, 9, 11, 5, g[7]).rect(177, 9, 6, 5, g[5]).rect(57, 9, 3, 5, g[8]), ink);

  // A board on the wall: a bent tube with quicksilver at two heights.
  part(p, (l) => l.rect(150, 24, 34, 54, g[3]).rect(150, 24, 34, 1, g[5]).rect(150, 24, 1, 54, g[5]), ink);
  for (let y = 29; y < 73; y += 4) p.rect(165, y, y % 3 ? 4 : 5, 1, g[7]);
  part(p, (l) => l.line([[158, 28], [158, 64], [161, 69], [167, 71], [173, 69], [176, 64], [176, 28]], glass[1], 5), glass[2]);
  p.line([[158, 54], [158, 64], [161, 69], [167, 71], [173, 69], [176, 64], [176, 37]], g[8], 4).line([[157, 54], [157, 64], [160, 69]], g[10]).line([[177, 37], [177, 64], [173, 70]], g[5]).rect(175, 36, 4, 1, g[10]).rect(156, 53, 5, 1, g[10]);
  part(p, (l) => l.rect(154, 22, 9, 3, brass[1]).rect(172, 22, 9, 3, brass[1]), ink);

  // A shelf of jars at the left, and one at the right.
  part(p, (l) => l.rect(0, 42, 40, 3, g[6]).rect(0, 42, 40, 1, g[8]).rect(204, 40, 56, 3, g[6]).rect(204, 40, 56, 1, g[8]), ink);
  for (const [x, n, high, full] of [[4, 11, 17, 7], [18, 8, 12, 9], [29, 10, 20, 5], [208, 10, 14, 6], [243, 13, 18, 11]]) { const foot = x > 100 ? 40 : 42; part(p, (l) => l.rect(x, foot - high, n, high, glass[0]).rect(x, foot - full, n, full, x % 3 ? g[7] : g[4]).rect(x, foot - full, n, 1, g[9]).rect(x + 1, foot - high + 2, 1, high - 4, glass[2]).rect(x - 1, foot - high - 3, n + 2, 3, g[6]).rect(x + 2, foot - high + 4, n - 4, 5, g[9]).rect(x + 3, foot - high + 6, n - 6, 1, g[4]), ink); }
  part(p, (l) => l.poly([[228, 24], [231, 24], [231, 30], [238, 40], [221, 40], [228, 30]], glass[0]).poly([[225, 35], [234, 35], [238, 40], [221, 40]], g[8]).line([[227, 31], [223, 38]], glass[2]).rect(227, 22, 5, 2, glass[2]), ink);

  // The bench.
  p.rect(0, 96, w, 6, g[6]).rect(0, 96, w, 1, g[8]).rect(0, 95, w, 1, ink).rect(0, 101, w, 1, g[4]).rect(0, 102, w, 13, g[1]).rect(0, 102, w, 1, ink);
  for (let x = 6; x < w; x += 50) p.rect(x, 105, 42, 10, g[2]).rect(x, 105, 42, 1, g[3]).rect(x + 16, 108, 10, 2, g[7]).rect(x + 16, 110, 10, 1, ink);

  // The tank. Its back edge, the metal, then what floats on it.
  part(p, (l) => l.rect(20, 40, 118, 55, glass[0]), glass[2]);
  p.rect(24, 40, 110, 22, glass[1]).rect(24, 40, 110, 22, (x, y) => ((x + y) % 28 < 5 ? glass[0] : null));
  const top = (x) => 62 + round(0.8 * sin(x / 6) + 0.6 * sin(x / 2.7));
  p.rect(21, 61, 116, 33, bands([g[9], g[8], g[7], g[6], g[4], g[2], g[3], g[5], g[7], g[8]], (x, y) => (y - 60 + 2.4 * sin(x / 13) + 1.2 * sin(x / 5)) / 35, { soft: 0.2 }));
  for (let x = 21; x < 137; x++) p.rect(x, 60, 1, top(x) - 60, glass[1]).dot(x, top(x), g[10]).dot(x, top(x) + 1, g[9]);

  // What the metal shows of the anvil, the wrong way up.
  p.poly([[46, 64], [112, 64], [100, 70], [96, 76], [64, 76], [60, 70]], (x, y) => (y % 3 ? g[3] : g[5]));
  // The anvil has gone in as far as its foot, and no further.
  const anvil = p.layer(); part(anvil, (l) => {
    l.poly([[34, 32], [44, 29], [106, 29], [106, 33], [122, 35], [106, 43], [94, 46], [90, 53], [90, 56], [106, 61], [106, 64], [52, 64], [52, 61], [70, 57], [70, 53], [64, 46], [52, 42]], (x, y) => (y < 32 ? g[7] : x > 98 ? g[3] : y < 42 ? g[5] : x < 74 ? g[5] : x < 84 ? g[4] : g[3]));
    l.line([[36, 32], [106, 32]], g[8]).line([[44, 29], [105, 29]], g[9]).rect(92, 30, 4, 2, ink).line([[107, 35], [120, 36]], g[6]);
    l.rect(60, 36, 14, 1, g[4]).rect(78, 38, 9, 1, g[4]);
  }, ink);
  p.put(anvil, 0, 2, { only: (x, y) => y < 62 });
  p.rect(57, 62, 45, 1, ink); for (let x = 48; x < 112; x++) if ((x + 3) % 9 > 2) p.dot(x, 63, g[10]);
  // A boat of paper, which is having an easier time.
  part(p, (l) => l.poly([[109, 54], [117, 57], [118, 44], [120, 57], [129, 54], [125, 62], [113, 62]], g[9]).poly([[119, 46], [120, 57], [129, 54], [125, 62], [119, 62]], g[7]).line([[113, 58], [125, 58]], g[6]), ink);
  // The front of the glass.
  p.line([[27, 48], [27, 88]], g[10], 2).line([[31, 56], [31, 74]], g[10]).rect(133, 50, 1, 38, glass[2]);
  part(p, (l) => l.rect(16, 36, 6, 59, g[4]).rect(16, 36, 2, 59, g[6]).rect(136, 36, 6, 59, g[4]).rect(136, 36, 2, 59, g[6]).rect(16, 92, 126, 4, g[4]).rect(16, 92, 126, 1, g[6]), ink);

  // A thermometer that will not be needing its case, and what was in it.
  part(p, (l) => l.line([[156, 92], [186, 87]], glass[2], 4).line([[157, 92], [175, 89]], g[9], 1).oval(154, 92, 3, 3, g[8]), ink);
  p.dot(153, 91, g[10]).line([[186, 85], [189, 87], [187, 89]], g[9]);
  drop(p, 194, 93, 3.4, 2); drop(p, 178, 94, 2, 1); drop(p, 202, 94, 1.6, 1);
  drop(p, 218, 87, 13, 8.4);
  drop(p, 246, 94, 3, 1.8);
  // The mouse sees a very wide mouse.
  p.oval(213, 86, 4, 2, g[9]).oval(211, 84, 1.4, 1, g[9]).oval(216, 84, 1.4, 1, g[9]).dot(212, 86, ink).dot(215, 86, ink);
  part(p, (l) => l.curve([[247, 92], [254, 93], [257, 87], [254, 82]], pink, 2), ink);
  part(p, (l) => l.blob([[234, 95], [234, 85], [239, 79], [246, 82], [249, 90], [248, 95]], (x) => (x > 243 ? g[8] : g[9])).oval(236, 75, 5.4, 4.4, g[9]).poly([[232, 74], [228, 77], [232, 79]], g[9]).oval(241, 70, 3.4, 3.4, g[8]).oval(241, 70, 2, 2, pink).oval(235, 69, 2.4, 2.8, g[9]).rect(230, 84, 5, 2, g[9]).rect(234, 94, 6, 2, pink), ink);
  p.rect(227, 77, 2, 1, pink).rect(232, 73, 3, 3, ink).rect(233, 74, 1, 1, g[10]).rect(230, 72, 7, 1, brass[1]).rect(231, 76, 5, 1, brass[1]).rect(230, 73, 1, 3, brass[1]).rect(236, 73, 1, 3, brass[1]).line([[237, 74], [241, 75]], brass[0]).dot(229, 84, pink).dot(229, 85, pink);
  return p;
};
