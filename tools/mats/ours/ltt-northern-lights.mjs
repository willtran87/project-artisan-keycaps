// Our own: a fishing village under the lights, where the rug still has to be beaten.
import { Pic, bands, hash, mix, shades, step } from '../kit.mjs';
import { part, stars } from '../bits.mjs';

export const shows = 'Red cabins on stilts by a fjord under curtains of light, and somebody outside beating a rug.';

const night = ['#0c0d16', '#13151f', '#151b34', '#14234f', '#122c78'], ink = '#080910', snow = ['#4c5f9e', '#8e9fd0', '#cbd6ee', '#f1f5fb'], barn = shades('#a83244'), wood = shades('#5d5468'), lamp = '#ffd88a', warm = '#f0a04a';
const cold = ['#c4f5da', '#58d6b4', '#1fa39a', '#167a9a', '#0a55b0', '#0a35a5', '#12245e'], hot = ['#ffd79a', '#e8822c', '#e2513f', '#dd2f5c', '#9a2d80', '#552a86', '#241f52'];
const { sin, floor, round } = Math;

export default (w, h) => {
  const sea = 78, p = new Pic(w, h, bands([night[1], night[1], night[2], night[2], night[3], night[4]], (x, y) => y / 82, { soft: 0.6 }));
  stars(p, 120, [snow[2], snow[3], snow[0]], 11, (x, y) => y < 66);

  // A curtain of light: a hem that winds along, folds that stand on it, colours from the hem upwards.
  const curtain = (x0, x1, hem, tall, cols, seed) => {
    for (let x = x0; x < x1; x++) {
      const y0 = round(hem(x)), slope = hem(x + 1) - hem(x - 1), fold = hash(floor((x + 3 * sin(x / 9)) / 3), seed, 5, 1), near = Math.min(1, (x - x0) / 14, (x1 - x) / 14), high = tall(x) * (0.72 + 0.4 * fold) * near;
      for (let y = y0; y > y0 - high && y >= 0; y--) { const t = (y0 - y) / high, k = step(t * (cols.length + 0.4) - 0.4 + (slope > 0.2 ? 0.7 : 0) + (fold < 0.3 ? 0.8 : 0), x, y, 0.5); if (k < cols.length - 1) p.dot(x, y, cols[Math.max(0, k)]); else if ((x + y) % 2 && !hot.includes(p.get(x, y))) p.dot(x, y, cols[cols.length - 1]); }
    }
  };
  curtain(120, 262, (x) => 30 + 9 * sin(x / 19) - (x - 120) * 0.03, (x) => 30 + 8 * sin(x / 15), hot, 4);
  curtain(-4, 128, (x) => 27 + 8 * sin(x / 17 + 2.2) + x * 0.06, (x) => 30 + 6 * sin(x / 11), hot, 9);
  curtain(-6, 266, (x) => 52 + 10 * sin(x / 27 + 0.6) + 3 * sin(x / 9), (x) => 34 + 9 * sin(x / 21 + 1), cold, 2);

  // Low round hills over the water, and the water with all of it once more.
  const hill = (x) => 71 - 8 * Math.exp(-(((x - 128) / 30) ** 2)) - 13 * Math.exp(-(((x - 26) / 34) ** 2)) - 12 * Math.exp(-(((x - 240) / 40) ** 2)) + 1.5 * sin(x / 7);
  for (let x = 0; x < w; x++) for (let y = round(hill(x)); y < sea; y++) p.dot(x, y, y < hill(x) + 1 ? snow[0] : y < hill(x) + 4 && (x * 3 + y * 5) % 11 < 4 ? night[4] : night[2]);
  const sky = p.px.slice(), dim = new Map();
  for (let y = sea; y < h; y++) for (let x = 0; x < w; x++) { const u = Math.max(0, Math.min(w - 1, x + round(2.4 * sin(y * 1.7 + x / 30)))), v = Math.max(0, sea - 1 - floor((y - sea) * 1.9)), c = sky[v * w + u]; if (!dim.has(c)) { const list = cold.includes(c) ? cold : hot.includes(c) ? hot : null; dim.set(c, list && mix(list[list.indexOf(c) & 6], night[2], 0.5)); } p.dot(x, y, (y * 5 + floor(x / 17) * 3) % 7 < 4 && dim.get(c) ? dim.get(c) : y < sea + 5 ? night[3] : night[2]); }
  p.rect(0, sea, w, 1, snow[0]);
  for (let i = 0; i < 40; i++) p.rect(hash(i, 1, 8, 2) * w, sea + 3 + hash(i, 2, 8, 2) * 34, 4 + hash(i, 3, 8, 2) * 9, 1, i % 3 ? night[1] : snow[0]);

  // A cabin on stilts: gable end to the left, long side to the right.
  const cabin = (x, y, a, b, tall, t, lit) => {
    for (let u = x + 2; u < x + a + b; u += 8) part(p, (l) => l.rect(u, y, 2, 16, wood[u < x + a ? 3 : 2]), ink);
    part(p, (l) => {
      l.rect(x + a, y - tall, b, tall, t[3]).poly([[x, y], [x, y - tall], [x + a / 2, y - tall - a * 0.55], [x + a, y - tall], [x + a, y]], t[4]);
      for (let u = x + 3; u < x + a + b; u += 4) l.line([[u, y - tall + 1], [u, y - 1]], u < x + a ? t[3] : t[2]);
      l.rect(x - 1, y - 1, a + b + 2, 2, wood[4]);
    }, ink);
    part(p, (l) => l.poly([[x + a / 2, y - tall - a * 0.55 - 3], [x + a / 2 + b, y - tall - a * 0.55 - 3], [x + a + b + 3, y - tall + 2], [x + a + 2, y - tall + 2]], snow[1]).line([[x + a / 2, y - tall - a * 0.55 - 2], [x + a + 2, y - tall + 2]], snow[3], 2).line([[x + a / 2, y - tall - a * 0.55 - 2], [x - 2, y - tall + 2]], snow[2], 3).line([[x + a / 2 + 2, y - tall - a * 0.55 - 3], [x + a / 2 + b, y - tall - a * 0.55 - 3]], snow[3]), ink);
    const win = (u, v, n, k, on) => p.rect(u - 1, v - 1, n + 2, k + 2, snow[3]).rect(u, v, n, k, on ? lamp : night[3]).rect(u + floor(n / 2), v, 1, k, snow[3]).rect(u, v + floor(k / 2), n, 1, snow[3]);
    win(x + floor(a / 2) - 2, y - tall + 3, 5, 6, lit[0]); for (let i = 0; i * 13 + 10 < b; i++) win(x + a + 6 + i * 13, y - tall + 6, 6, 6, lit[i + 1]);
    for (let j = y + 14; j < h; j += 3) if (lit[0]) p.rect(x + a / 2 - 4 + (j % 4), j, 7, 1, warm);
  };
  // Left: rocks, a cabin, a walkway with the one who has work to do.
  part(p, (l) => l.blob([[-6, 120], [-6, 86], [10, 82], [24, 87], [34, 97], [40, 120]], (x, y) => (x < 14 ? wood[2] : wood[1])).blob([[-6, 88], [-6, 82], [10, 79], [24, 85], [32, 95], [22, 92], [12, 88]], snow[2]), ink);
  cabin(4, 88, 22, 30, 20, barn, [true, true, false]);
  for (const x of [62, 78, 94, 110]) part(p, (l) => l.rect(x, 90, 2, 16, wood[3]), ink);
  part(p, (l) => l.rect(56, 88, 62, 3, wood[4]).rect(56, 88, 62, 1, snow[2]), ink);
  part(p, (l) => l.rect(72, 62, 2, 26, wood[4]).rect(98, 62, 2, 26, wood[3]).rect(71, 64, 30, 1, wood[5]), ink);
  part(p, (l) => l.rect(76, 63, 20, 20, hot[3]).rect(76, 63, 20, 2, hot[1]).rect(76, 80, 20, 2, hot[1]).rect(79, 67, 14, 11, hot[5]).poly([[86, 68], [92, 72.5], [86, 77], [80, 72.5]], cold[2]).poly([[86, 70], [89, 72.5], [86, 75], [83, 72.5]], hot[0]), ink);
  for (const [x, y] of [[102, 70], [104, 74], [102, 78], [106, 67], [107, 78]]) p.dot(x, y, snow[2]).dot(x + 1, y, snow[1]);
  part(p, (l) => l.rect(111, 80, 3, 8, night[4]).rect(116, 80, 3, 8, night[4]).blob([[110, 82], [110, 71], [114, 68], [119, 71], [120, 82]], cold[2]).each((c, x) => (x > 117 ? cold[3] : c)).oval(114, 63, 3.6, 4, '#e8b48c').poly([[110, 62], [111, 57], [117, 57], [119, 62], [118, 66], [116, 61]], warm).line([[113, 73], [107, 68], [109, 60]], cold[2], 3), ink);
  p.rect(112, 63, 1, 2, ink).line([[109, 60], [102, 54]], wood[6]); part(p, (l) => l.ring(99, 52, 4, 3, wood[6], 0.7).line([[97, 50], [101, 54]], wood[6]), ink);

  // Right: two more cabins, one with its nets out.
  part(p, (l) => l.blob([[266, 120], [266, 84], [250, 80], [234, 86], [224, 98], [216, 120]], wood[1]).blob([[266, 88], [266, 80], [250, 77], [234, 84], [226, 95], [240, 91], [252, 87]], snow[2]), ink);
  cabin(204, 84, 18, 38, 18, shades('#c98a3e'), [true, false, true, false]);
  cabin(150, 90, 22, 34, 20, barn, [true, true, true]);
  // A boat on its rope, light in the wheelhouse.
  p.rect(204, 108, 44, 2, ink);
  part(p, (l) => l.poly([[206, 98], [246, 98], [252, 93], [247, 107], [212, 107]], cold[3]).rect(206, 98, 42, 2, snow[3]).rect(214, 88, 13, 10, snow[2]).rect(223, 88, 4, 10, snow[1]).rect(212, 86, 17, 2, barn[4]).rect(216, 90, 6, 4, lamp).rect(236, 78, 1, 20, wood[5]).rect(235, 77, 3, 2, warm), ink);
  p.line([[236, 80], [250, 94]], wood[5]).line([[236, 80], [228, 88]], wood[5]).line([[206, 100], [196, 98]], wood[5]).rect(214, 110, 9, 1, warm).rect(233, 111, 6, 1, warm);
  return p;
};
