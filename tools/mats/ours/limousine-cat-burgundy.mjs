// Our own: the long black car, and the cats who would not dream of walking.
import { Pic, bands, hash, mix, shades } from '../kit.mjs';
import { part, stars } from '../bits.mjs';

export const shows = 'A long black limousine full of smartly dressed cats, driving past the lights of a theatre at night.';

const wine = shades('#7a1519'), black = '#0c0a0a', gold = '#d8b21c', gilt = shades('#d8b21c'), lamp = '#f7e08a', coal = '#231d20', sheen = '#4d3f45', white = '#f4ead8', cream = '#dcc9ab', ginger = '#c8702c', pink = '#e08a86';

/** A passenger from the front, `r` wide each way. */
function head(p, x, y, r, coat, dark, iris, marks) {
  const T = (u, v) => [x + r * u, y + r * v];
  part(p, (l) => {
    l.poly([T(-1, 0), T(-0.95, -1.25), T(-0.15, -0.6)], coat).poly([T(1, 0), T(0.95, -1.25), T(0.15, -0.6)], coat).blob([T(0, -0.72), T(-0.65, -0.6), T(-1.02, 0), T(-0.85, 0.52), T(0, 0.84), T(0.85, 0.52), T(1.02, 0), T(0.65, -0.6)], coat);
    const q = p.layer(); marks?.(q, T); l.put(q, 0, 0, { only: (u, v) => l.has(u, v) });
    const was = l.layer().put(l); l.each((c, u, v) => (was.has(u + 2, v + 2) ? c : c === coat ? dark : c));
  }, black);
  for (const s of [-1, 1]) { p.line([T(s * 0.72, -0.5), T(s * 0.74, -0.78)], pink, 2); const [a, b] = T(s * 0.45, 0).map(Math.round); p.rect(a - 1, b - 1, 3, 3, iris).rect(a, b - 1, 1, 3, black); }
  const [a, b] = T(0, 0.36).map(Math.round); p.rect(a - 1, b, 2, 1, pink).dots([[a - 2, b + 2], [a - 1, b + 1], [a, b + 1], [a + 1, b + 2]], coat === coal ? sheen : black);
}

export default (w, h) => {
  const p = new Pic(w, h, bands([wine[0], wine[1], wine[2], wine[3]], (x, y) => y / 70, { soft: 0.5 }));
  stars(p, 40, [cream, lamp, wine[5]], 11, (x, y) => y < 26);
  // Two searchlights over the roofs.
  for (const [x, u, n] of [[108, 70, 9], [120, 176, 9]]) p.poly([[x, 60], [x + 3, 60], [u + n, -1], [u - n, -1]], (a, b) => mix(p.get(a, b), wine[5], 0.3));
  // The town, two streets deep.
  for (const [seed, low, tone, on] of [[3, 24, wine[2], wine[4]], [8, 40, wine[1], gold]]) for (let i = 0, x = -6; x < w; i++) {
    const n = 13 + Math.floor(hash(i, 1, seed, 5) * 14), y = low - 8 + Math.floor(hash(i, 2, seed, 5) * 20); p.rect(x, y, n, h, tone).rect(x, y, n, 1, wine[3]); if (i % 3 === 1) p.rect(x + 4, y - 6, 1, 6, tone);
    for (let v = y + 4; v < 84; v += 6) for (let u = 3; u < n - 3; u += 5) if (hash(x + u, v, seed, 5) > 0.55) p.rect(x + u, v, 2, 3, on); x += n + 1;
  }
  // The theatre: a stepped front, a canopy, and a great many bulbs.
  part(p, (l) => l.rect(78, 14, 76, 80, wine[4]).rect(90, 6, 52, 8, wine[4]).rect(104, 0, 24, 6, wine[4]).rect(78, 14, 76, 1, wine[6]).rect(90, 6, 52, 1, wine[6]).rect(104, 0, 24, 1, wine[6]), black);
  for (const x of [84, 92, 100, 129, 137, 145]) p.rect(x, 16, 3, 6, wine[2]).rect(x, 16, 1, 6, wine[5]);
  part(p, (l) => l.oval(114, 11, 9, 5, gold).poly([[121, 11], [129, 5], [127, 11], [129, 17]], gold).line([[110, 8], [118, 7]], lamp), black);
  p.rect(108, 9, 2, 2, black).line([[114, 8], [115, 11], [114, 14]], gilt[2]);
  for (let x = 80; x < 154; x += 4) p.rect(x, 23, 2, 2, x % 8 ? lamp : gold);

  // The road, wet enough to hold the lights, and the kerb.
  p.rect(0, 84, w, 3, wine[3]).rect(0, 84, w, 1, wine[5]).rect(0, 87, w, 14, '#2a0f13').rect(0, 87, w, 1, black);
  for (let i = 0; i < 30; i++) p.rect(hash(i, 1, 3, 9) * w, 94 + Math.floor(hash(i, 2, 3, 9) * 7), 5 + hash(i, 3, 3, 9) * 12, 1, i % 3 ? wine[2] : '#8a6a1c');

  // Street lamps.
  for (const x of [20, 236]) { p.oval(x + 1, 17, 11, 11, (u, v) => ((u + v) % 2 ? wine[3] : null)).oval(x + 1, 17, 9, 9, wine[3]); part(p, (l) => l.rect(x, 22, 3, 62, coal).rect(x - 2, 78, 7, 6, coal).oval(x + 1, 17, 5, 5, lamp).rect(x - 1, 10, 5, 2, gold), black); }

  // The car. Its floor first, then the long cabin and the glass.
  p.rect(12, 92, 236, 3, black);
  part(p, (l) => {
    l.blob([[10, 66], [14, 58], [40, 54], [130, 53], [206, 54], [236, 58], [250, 64], [252, 76], [248, 86], [130, 87], [12, 86], [8, 76]], coal);
    l.poly([[30, 58], [42, 30], [49, 26], [190, 26], [199, 30], [216, 58]], coal);
  }, black);
  p.line([[47, 27], [192, 27]], sheen, 2).line([[14, 60], [40, 56], [208, 56], [238, 60]], sheen).line([[10, 70], [250, 70]], gold).line([[10, 71], [250, 71]], gilt[2]).rect(14, 82, 232, 3, black);
  p.rect(74, 60, 40, 1, sheen).rect(150, 60, 36, 1, sheen);
  for (const x of [67, 119, 171]) p.rect(x, 58, 1, 25, black).rect(x + 5, 64, 6, 2, gold);
  const panes = [[42, 23], [68, 24], [94, 24], [120, 24], [146, 24], [173, 29]], inPane = (k) => (x, y) => { const [a, n] = panes[k]; return y > 30 && y < 56 && x >= a - (k === 0 ? (y - 38) * 0.4 : 0) && x < a + n - (k === 5 ? (50 - y) * 0.6 : 0); };
  for (let k = 0; k < 6; k++) {
    const inside = p.layer().rect(26, 28, 196, 30, gold).rect(26, 28, 196, 4, gilt[2]).rect(26, 50, 196, 8, wine[3]).rect(26, 50, 196, 1, wine[5]), x = panes[k][0] + 12;
    if (k === 0) part(inside, (l) => l.blob([[x - 14, 58], [x - 13, 44], [x - 4, 38], [x + 6, 42], [x + 10, 58]], cream).line([[x - 12, 48], [x - 5, 41]], white, 2), black);
    if (k === 1) { head(inside, x, 45, 10, white, cream, '#5f8fa8'); for (const u of [-6, -3, 0, 3, 6]) inside.rect(x + u, 53, 2, 2, lamp); }
    if (k === 2) { head(inside, x, 48, 10, coal, black, lamp); part(inside, (l) => l.rect(x - 7, 39, 15, 2, wine[4]).rect(x - 4, 32, 9, 7, wine[4]).rect(x - 4, 37, 9, 2, gold), black); }
    if (k === 3) { head(inside, x, 45, 10, ginger, '#9c5220', lamp, (q, T) => q.oval(...T(0, 0.55), 5, 3, white)); inside.rect(x - 8, 43, 7, 4, black).rect(x + 2, 43, 7, 4, black).rect(x - 1, 43, 3, 1, black).rect(x - 7, 44, 2, 1, white).rect(x + 3, 44, 2, 1, white); }
    if (k === 4) { head(inside, x - 5, 49, 7, cream, '#b39d7d', '#6b4a1c'); head(inside, x + 6, 47, 7, coal, black, lamp); }
    if (k === 5) { head(inside, x - 1, 45, 10, coal, black, lamp); part(inside, (l) => l.rect(x - 7, 34, 13, 5, wine[4]).rect(x - 8, 39, 15, 1, sheen).rect(x - 2, 35, 3, 3, gold), black); inside.ring(x + 14, 54, 3, 6, black, 0, 2); }
    p.put(inside, 0, 0, { only: inPane(k) });
  }
  // One of them has sat down the wrong way round, and shut the window on nothing important.
  part(p, (l) => l.curve([[46, 53], [43, 62], [48, 70], [56, 74], [60, 69]], cream, [7, 6, 6, 5, 4]).curve([[44, 55], [42, 62], [46, 69]], white, 2), black);
  // Wheels, lights, and the small gold cat on the bonnet.
  for (const x of [38, 216]) part(p, (l) => l.oval(x, 85, 11, 11, black).oval(x, 85, 8, 8, '#5b5054').oval(x, 85, 6, 6, white).oval(x, 85, 5, 5, wine[4]).oval(x, 85, 2, 2, gold), sheen);
  p.poly([[251, 64], [260, 60], [260, 84], [251, 72]], gilt[3]).poly([[251, 65], [260, 64], [260, 77], [251, 70]], gold);
  part(p, (l) => l.oval(247, 67, 3, 4, lamp).rect(240, 80, 14, 3, gold), black);
  part(p, (l) => l.rect(8, 63, 4, 7, pink).rect(6, 80, 14, 3, gold), black);
  part(p, (l) => l.rect(238, 55, 4, 4, gold).rect(239, 51, 4, 5, gold).dot(239, 50, gold).dot(242, 50, gold), black);
  return p;
};
