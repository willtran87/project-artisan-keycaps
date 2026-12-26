// Our own: a brass submarine among giant shells, in the blues of the real mat.
import { Pic, bands, hash, mix, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A riveted submarine shining its lamp between giant nautilus shells, deep down in the dark.';

const sea = ['#0c1b31', '#11233c', '#113452', '#124666', '#1c5f80', '#3f86a0', '#8fc3c9'], ink = '#081425', lamp = '#d8efe0', metal = shades('#2b6f88');

/** A nautilus: a coiled shell with stripes on its back, and a face full of arms at the front. `r` is its size, `flip` which way it swims. */
function nautilus(p, cx, cy, r, flip = 1, tone = sea) {
  const l = p.layer(), end = 1.5 * Math.PI, at = (a, k = 1) => { const d = r * Math.exp(0.17 * (a - end)) * k; return [cx + flip * d * Math.cos(a), cy - d * Math.sin(a)]; }, to = (x, y) => [cx + flip * r * x, cy + r * y];
  // The arms and the head, half inside the shell.
  for (const [i, [x, y]] of [[1.15, 0.05], [1.3, 0.3], [1.35, 0.55], [1.25, 0.82], [1, 1.05], [0.72, 1.15]].entries()) l.curve([to(0.1, 0.55), to(x * 0.55, y * 0.6 + 0.2), to(x * 0.85, y + 0.08), to(x, y)], tone[i % 2 ? 4 : 5], [r / 5, r / 12, 1]);
  l.blob([to(-0.05, 0.25), to(0.4, 0.2), to(0.55, 0.45), to(0.45, 0.8), to(0, 0.9)], tone[4]);
  l.poly(Array.from({ length: 72 }, (_, i) => at(end - (i / 71) * 2 * Math.PI)), tone[5]);
  l.outline(ink);
  const shell = l.layer().poly(Array.from({ length: 72 }, (_, i) => at(end - (i / 71) * 2 * Math.PI)), ink);
  l.each((c, x, y) => (shell.has(x, y) && y > cy + r * 0.42 ? tone[4] : c));
  // Stripes from the rim towards the middle, wide outside and gone before they reach it.
  for (let a = 0.5; a < 4.1; a += 0.45) { const w = Math.max(1, r / 5.5); l.poly([at(a, 0.99), at(a + 0.22, 0.99), at(a + 0.2, 0.5 + (a % 0.9) * 0.15)], tone[3]); if (w > 4) l.line([at(a + 0.02, 0.97), at(a + 0.2, 0.52)], tone[2]); }
  l.line(Array.from({ length: 60 }, (_, i) => at(end - 2 * Math.PI - (i / 59) * 7)), ink);
  l.line(Array.from({ length: 24 }, (_, i) => at(0.9 + i * 0.07, 0.93)), tone[6]);
  const [ex, ey] = to(0.24, 0.42); if (r > 14) l.oval(ex, ey, r * 0.1, r * 0.1, tone[6]).oval(ex, ey, r * 0.04, r * 0.04, ink); else l.rect(ex, ey, 2, 2, ink);
  p.put(l);
}

export default (w, h) => {
  const p = new Pic(w, h, bands([sea[3], sea[2], sea[2], sea[1], sea[1], sea[0]], (x, y) => y / h + 0.0006 * Math.abs(x - 90), { soft: 0.6 }));
  // Light falling in from far above.
  for (const [x, a, b] of [[60, 14, 30], [104, 8, 22], [140, 12, 34]]) p.poly([[x, -1], [x + a, -1], [x + a - 30, 74], [x - b - 26, 74]], (u, v) => (v < 50 || (u + v) % 2 ? mix(p.get(u, v), sea[4], 0.22) : null));

  // Far shells, only shapes.
  nautilus(p, 28, 20, 13, 1, [ink, sea[1], sea[2], sea[2], sea[3], sea[3], sea[4]]);
  nautilus(p, 186, 18, 9, -1, [ink, sea[1], sea[2], sea[2], sea[3], sea[3], sea[4]]);

  // The sea floor: ledges, one line after another, the way a chart draws them.
  const floor = (x, k) => 92 + k * 7 - 9 * Math.exp(-(((x - 20) / 34) ** 2)) - 14 * Math.exp(-(((x - 236) / 30) ** 2)) + 3 * Math.sin(x / 13 + k) + 2 * Math.sin(x / 5.3 + k * 2);
  for (let k = 0; k < 5; k++) for (let x = 0; x < w; x++) { const y = Math.round(floor(x, k)); for (let j = y; j < h; j++) p.dot(x, j, k % 2 ? sea[1] : sea[2]); p.dot(x, y, k < 2 ? sea[4] : sea[3]).dot(x, y + 1, sea[0]); }

  // The beam goes first, and the boat follows it.
  p.poly([[160, 53], [260, 20], [260, 96], [160, 61]], (x, y) => { const edge = Math.abs(y - 57 - (x - 160) * 0.01) / (4 + (x - 160) * 0.37); return edge < 0.55 ? mix(p.get(x, y), lamp, x < 206 ? 0.3 : 0.24) : (x + y) % 2 ? mix(p.get(x, y), lamp, 0.24) : null; });

  // The boat.
  part(p, (l) => {
    l.poly([[52, 57], [38, 42], [44, 41], [66, 51]], metal[2]).poly([[52, 58], [38, 74], [44, 75], [66, 64]], metal[1]);
    l.poly([[92, 45], [96, 33], [118, 33], [124, 45]], metal[3]).rect(95, 31, 25, 3, metal[4]).rect(105, 20, 2, 12, metal[2]).rect(105, 19, 6, 2, metal[4]);
    l.blob([[48, 57], [62, 48], [92, 43], [124, 43], [148, 48], [161, 57], [148, 67], [124, 72], [92, 72], [62, 67]], bands([metal[5], metal[4], metal[3], metal[3], metal[2], metal[1]], (x, y) => (y - 43) / 29, { soft: 0.4 }));
  }, ink);
  for (const x of [72, 90, 134, 148]) p.curve([[x, 47 + Math.abs(x - 108) * 0.05], [x + 2, 57], [x, 68 - Math.abs(x - 108) * 0.05]], metal[1]);
  for (let x = 58; x < 154; x += 4) p.dot(x, 57, metal[6]);
  for (const x of [98, 111, 124]) part(p, (l) => l.oval(x, 56, 4, 4, lamp).oval(x, 56, 3, 3, '#f7d98b').rect(x - 3, 56, 7, 1, metal[1]).rect(x, 53, 1, 7, metal[1]), ink);
  p.rect(100, 37, 5, 4, '#f7d98b').rect(109, 37, 5, 4, '#f7d98b');
  part(p, (l) => l.oval(160, 57, 3, 4, lamp).rect(156, 53, 3, 9, metal[4]), ink);
  // Its screw, and the bubbles behind that.
  part(p, (l) => l.oval(45, 52, 2, 5, metal[5], 0.4).oval(45, 63, 2, 5, metal[4], -0.4).rect(45, 56, 5, 3, metal[3]), ink);
  for (const [x, y, r] of [[36, 55, 2], [29, 61, 1.4], [31, 48, 1], [22, 53, 2.4], [15, 60, 1], [12, 47, 1.6]]) p.ring(x, y, r, r, sea[5]);

  // The big shells, one caught in the light.
  nautilus(p, 222, 55, 27, -1);
  nautilus(p, 20, 82, 17, 1, [ink, sea[1], sea[2], sea[3], sea[3], sea[4], sea[5]]);

  // Weeds, and small fish that keep together.
  for (let i = 0; i < 13; i++) { const x = [64, 69, 74, 110, 114, 120, 168, 172, 178, 183, 248, 253, 258][i], y = 113, n = 14 + hash(i, 1, 2, 3) * 16; p.curve([[x, y], [x + 3, y - n * 0.35], [x - 2, y - n * 0.7], [x + 2, y - n]], i % 2 ? sea[4] : sea[3], [2.4, 1]); }
  for (const [x, y] of [[140, 88], [147, 85], [149, 91], [156, 88], [158, 82], [164, 86], [66, 32], [73, 29], [75, 35], [82, 32]]) p.dots([[x, y], [x + 1, y], [x + 2, y], [x + 1, y - 1], [x + 1, y + 1], [x - 1, y - 1], [x - 1, y + 1]], sea[5]).dot(x + 2, y, sea[6]);
  return p;
};
