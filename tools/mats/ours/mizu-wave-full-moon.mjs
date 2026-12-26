// Our own: low tide, and the full moon is only to be seen in a rock pool.
import { Pic, bands, hash, shades, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A rock pool at low tide with the full moon lying in it, a crab, starfish, anemones and two small fish.';

const ink = '#0c1122', deep = '#141b33', navy = '#1b2440', dusk = '#2b385a', slate = '#55688a', pale = '#a8c6da', white = '#f4f6f4', stone = shades('#4a5875'), brown = shades('#6e4a34'), crab = shades('#a8593a'), star = shades('#c98f62');

/** The crab's claw, wide open. */
const CLAW = `
...i......i..
..iai....iai.
.icai....iabi
.icaai..iaabi
icaaai..iaabi
icaaaai.iaabi
icaaaaaiaaabi
icaaaaaaaaabi
.iaaaaaaaabi.
.iaaaaaaabbi.
..iiaaabbbi..
....iiiiii...`;

export default (w, h) => {
  const p = new Pic(w, h, bands([deep, deep, navy, navy, '#222e4e', dusk], (x, y) => Math.hypot((x - 140) / 116, (y - 58) / 54), { soft: 0.4 }));
  // Sand at the bottom of it, seen through the water, with pebbles.
  p.blob([[44, 84], [80, 74], [120, 86], [160, 80], [204, 88], [210, 116], [40, 116]], (x, y) => ((x + y) % 2 && y < 84 ? null : navy));
  for (let i = 0; i < 26; i++) { const x = 52 + hash(i, 1, 4, 1) * 150, y = 84 + hash(i, 2, 4, 1) * 16, r = 1.4 + hash(i, 3, 4, 1) * 2; p.oval(x, y, r * 1.5, r, dusk).line([[x - r, y - r * 0.6], [x, y - r]], i % 3 ? '#3f4f74' : slate); }
  // The moon, whole for once, cut into slices by the ripples, with its light around it.
  const M = [172, 50], R = 21;
  for (const [k, n] of [[1.34, 0.8], [1.75, 0.62], [2.2, 0.45]]) for (let a = 0; a < 360; a += 1) { const t = (a * Math.PI) / 180; if ((Math.sin(a / 9 + k * 7) + 1) / 2 < n) p.dot(M[0] + R * k * 1.12 * Math.cos(t), M[1] + R * k * 0.72 * Math.sin(t), k < 1.5 ? slate : '#3f4f74'); }
  for (let y = -R; y <= R; y++) {
    const half = Math.sqrt(R * R - y * y), gap = y > 3 && [5, 9, 12, 15, 17, 19].includes(y), slide = y < 4 ? 0 : Math.round((y - 2) * 0.32 * Math.sin(y * 1.9));
    if (!gap) p.rect(Math.round(M[0] - half + slide), M[1] + y, Math.round(half * 2), 1, white); else p.rect(Math.round(M[0] - half * 0.5 + slide), M[1] + y, Math.round(half * 0.7), 1, pale);
  }
  for (const [x, y, rx, ry] of [[163, 42, 5, 3.4], [172, 36, 3.4, 2], [181, 46, 4.6, 3], [170, 51, 3, 1.6], [186, 38, 2, 1.4], [158, 50, 1.6, 1]]) p.oval(x, y, rx, ry, (u, v) => (p.get(u, v) === white ? '#d3e0e8' : null));
  for (const [x, y, n] of [[164, 74, 14], [176, 77, 9], [160, 80, 8], [172, 83, 5]]) p.rect(x, y, n, 1, pale);

  // Two gobies, looking up at it.
  for (const [x, y, f] of [[128, 68, 1], [112, 77, 1]]) part(p, (l) => l.blob([[x, y], [x + 8 * f, y - 3], [x + 17 * f, y - 2], [x + 20 * f, y + 1], [x + 16 * f, y + 4], [x + 8 * f, y + 3]], slate).poly([[x + 1, y], [x - 5, y - 4], [x - 4, y + 4]], slate).poly([[x + 7, y - 2], [x + 10, y - 6], [x + 14, y - 3]], '#3f4f74').line([[x + 4, y + 2], [x + 15, y + 3]], pale).dot(x + 17, y - 1, white).line([[x + 6, y], [x + 6, y + 1]], dusk).line([[x + 10, y - 1], [x + 10, y + 1]], dusk), ink);

  // The rocks all round, back ones first, each with a line where the water touches it.
  const rock = (x, y, rx, ry, t, seed) => {
    const pts = Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * 2 * Math.PI, k = 0.84 + 0.3 * hash(i, seed, 6, 2); return [x + rx * k * Math.cos(a), y + ry * k * Math.sin(a)]; });
    const l = p.layer(); l.blob(pts, t[2]); p.put(l.layer().put(l).outline(slate), 0, 1);
    l.each((c, u, v) => { const d = (u - x) / rx + ((v - y) / ry) * 1.3 + 0.16 * Math.sin(u / 5 + seed); return d < -0.95 ? t[5] : d < -0.2 ? t[4] : d < 0.55 ? t[3] : c; });
    l.outline(ink); p.put(l);
    const [a, b] = [x - rx * 0.2, y - ry * 0.35]; p.line([[a, b], [a + rx * 0.18, b + ry * 0.4], [a + rx * 0.1, b + ry * 0.8]], t[1]);
    if (seed % 2) for (let i = 0; i < 4; i++) { const u = x + rx * (hash(i, seed, 1, 9) - 0.6) * 0.9, v = y + ry * (hash(i, seed, 2, 9) - 0.6) * 0.8; p.oval(u, v, 1.4, 1, pale).dot(u, v, ink); }
  };
  // The sea is behind them, still going out.
  p.rect(0, 0, w, 14, dusk).rect(0, 4, w, 1, slate);
  for (let i = 0; i < 30; i++) p.rect(Math.round(hash(i, 1, 8, 8) * w), 1 + (i % 5) * 2, 5 + (i % 5) * 3, 1, i % 3 ? slate : pale);
  for (const [i, v] of [[-4, 15, 26, 14], [36, 14, 22, 9], [74, 14, 21, 7], [109, 13, 18, 6], [141, 14, 19, 7], [178, 13, 21, 7], [218, 14, 24, 10], [256, 18, 22, 15]].entries()) rock(...v, i % 3 === 1 ? brown : stone, i + 1);
  for (const [i, v] of [[2, 46, 27, 22], [256, 54, 34, 27], [10, 84, 34, 22], [250, 92, 34, 22]].entries()) rock(...v, i % 2 ? brown : stone, i + 11);
  for (const [i, v] of [[58, 112, 30, 13], [104, 116, 27, 10], [148, 117, 28, 10], [196, 114, 30, 13]].entries()) rock(...v, i % 2 ? brown : stone, i + 20);

  // Anemones on the left, open because nobody has poked them.
  const anemone = (x, y, r, t) => {
    const ring = (n, q, turn, c, tip) => part(p, (l) => { for (let i = 0; i < n; i++) { const a = turn + (i / n) * 2 * Math.PI, u = Math.cos(a), v = Math.sin(a) * 0.8, bend = 0.22 * r; l.line(smooth([[x, y], [x + u * r * q * 0.6 - v * bend, y + v * r * q * 0.6 + u * bend * 0.6], [x + u * r * q, y + v * r * q]]), c, [r * 0.34, r * 0.24]).oval(x + u * r * q, y + v * r * q, 0.9, 0.9, tip); } }, ink);
    p.oval(x + 2, y + r * 0.5, r * 1.1, r * 0.8, deep);
    ring(13, 1.2, 0.1, slate, pale); ring(9, 0.78, 0.4, pale, white);
    part(p, (l) => l.oval(x, y, r * 0.36, r * 0.28, t[4]).oval(x - 1, y - 1, r * 0.16, r * 0.1, t[6]), t[1]);
  };
  anemone(63, 38, 12, brown); anemone(80, 60, 9, crab); anemone(44, 62, 14, crab);

  // Two starfish.
  const starfish = (x, y, r, turn) => { const arm = (k, q) => [x + r * q * Math.cos(turn + (k / 5) * 2 * Math.PI), y + r * q * 0.8 * Math.sin(turn + (k / 5) * 2 * Math.PI)]; part(p, (l) => { for (let k = 0; k < 5; k++) l.line([[x, y], arm(k, 1)], star[4], [r * 0.75, r * 0.28]); l.rim((c) => star[6], (c) => star[2]); }, ink); for (let k = 0; k < 5; k++) for (const q of [0.3, 0.55, 0.8]) p.dot(...arm(k, q), star[6]); };
  starfish(22, 90, 15, -1.3); starfish(92, 88, 9, 0.3);

  // The crab, who has walked over to have a look.
  const [cx, cy] = [224, 62];
  part(p, (l) => {
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) l.line([[cx + s * 9, cy + 2 + i], [cx + s * (17 + i), cy - 2 + i * 5], [cx + s * (20 - i * 2), cy + 6 + i * 5]], crab[i % 2 ? 2 : 3], [3, 1.6, 1]);
    l.line([[cx - 9, cy - 3], [cx - 16, cy - 7], [cx - 17, cy - 13]], crab[3], 3).line([[cx + 9, cy - 3], [cx + 16, cy - 5], [cx + 18, cy - 10]], crab[3], 3);
  }, ink);
  p.stamp(cx - 25, cy - 24, CLAW, { i: ink, a: crab[4], b: crab[2], c: crab[6] }).stamp(cx + 12, cy - 20, CLAW, { i: ink, a: crab[4], b: crab[2], c: crab[6] }, { flip: true });
  part(p, (l) => l.rect(cx - 5, cy - 11, 2, 5, crab[3]).rect(cx + 3, cy - 11, 2, 5, crab[3]).rect(cx - 6, cy - 14, 4, 4, white).rect(cx + 2, cy - 14, 4, 4, white).blob([[cx - 13, cy - 3], [cx - 8, cy - 8], [cx, cy - 9], [cx + 8, cy - 8], [cx + 13, cy - 3], [cx + 8, cy + 6], [cx, cy + 8], [cx - 8, cy + 6]], crab[4]).each((c, x, y) => (c === crab[4] ? (y > cy + 3 ? crab[2] : y < cy - 6 ? crab[6] : c) : c)), ink);
  p.rect(cx - 6, cy - 13, 2, 2, ink).rect(cx + 2, cy - 13, 2, 2, ink).line([[cx - 4, cy + 1], [cx - 2, cy + 2], [cx + 2, cy + 2], [cx + 4, cy + 1]], ink).dots([[cx - 7, cy - 3], [cx + 6, cy - 4], [cx - 1, cy - 5]], crab[6]);
  return p;
};
