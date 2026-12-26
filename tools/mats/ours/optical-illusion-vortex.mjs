// Our own: a whirlpool out at sea, and a trawler that wants nothing to do with it.
import { Pic, bands, hash, mix, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A trawler puffing away from a great grey whirlpool, which has already caught a bath duck and a chair.';

const g = ['#131217', '#1f1e23', '#2e2d31', '#403e45', '#55525a', '#77747a', '#9c989c', '#c9c6c6', '#ecebe8'], ink = '#0b0a0e', warm = '#ffd98a', amber = '#e0953f', wood = shades('#7d6a63');
const { atan2, cos, exp, floor, log, PI, sin } = Math;

const CX = 176, CY = 56, FLAT = 0.4, sink = (r) => 17 * exp(-r / 42), on = (r, a) => [CX + r * cos(a), CY + sink(r) + r * FLAT * sin(a)];
/** Where a dot of a ring is on the three arms that run down the hole, from 0 to 1. */
const arm = (x, y, r) => { const t = (atan2((y - CY - sink(r)) / FLAT, x - CX) / (2 * PI)) * 3 + 2.1 * log(r); return t - floor(t); };

export default (w, h) => {
  const p = new Pic(w, h, g[4]);
  // The water, ring by ring from far out to the hole. It gets darker on the way down.
  for (let r = 212; r > 5; r -= 1) {
    const deep = Math.min(5, Math.max(0, log(r / 8) * 1.75)), k = floor(deep), odd = deep - k;
    p.oval(CX, CY + sink(r), r, r * FLAT, (x, y) => { const t = arm(x, y, r), d = k + (odd > 0.5 && (x + y) % 2 ? 1 : 0); return g[Math.max(0, Math.min(5, d + (t < 0.4 ? 1 : 0) - (t > 0.82 ? 1 : 0)))]; });
  }
  p.oval(CX, CY + 17, 6, 2.6, ink);
  // Foam along the front of each arm, torn up here and there.
  for (let k = 0; k < 3; k++) for (const [lag, c, gap] of [[0, g[8], 0.24], [0.05, g[7], 0.45], [0.13, g[6], 0.55], [0.44, g[6], 0.62]]) {
    let run = [];
    for (let i = 0; i <= 900; i++) { const r = 9 * exp(i / 290), a = ((k + lag - 2.1 * log(r)) / 3) * 2 * PI, gone = hash(floor(i / 15), k, lag * 100, 3) < gap; if (!gone) run.push(on(r, a)); if ((gone || i === 900) && run.length > 1) { p.line(run, c, r > 46 && lag === 0 ? 2 : 1); } if (gone) run = []; }
  }

  // The sky, and rain on its way.
  for (let y = 0; y < 20; y++) for (let x = 0; x < w; x++) p.dot(x, y, bands([g[4], g[5], g[6], g[7]], (u, v) => v / 21, { soft: 0.7 })(x, y));
  const storm = p.layer();
  for (const [x, y, a, b] of [[128, 0, 18, 4], [150, 1, 20, 7], [172, 2, 22, 9], [198, 1, 24, 11], [226, 2, 22, 9], [252, 1, 20, 11]]) storm.oval(x, y, a, b, g[3]);
  for (const [x, y, a, b] of [[150, -2, 18, 6], [174, -2, 20, 8], [200, -3, 22, 10], [228, -3, 22, 9], [254, -3, 18, 10]]) storm.oval(x, y, a, b, g[4]);
  p.put(storm);
  p.rect(0, 20, w, 1, g[2]);
  for (let i = 0; i < 24; i++) { const x = 172 + i * 4, y = 12 + (i % 3); p.line([[x, y], [x - 2, y + 5]], g[4]); }

  // The lighthouse on its rock, and its beam.
  p.poly([[25, 6], [118, 0], [118, 15], [25, 9]], (x, y) => (x < 84 || (x + y) % 2 ? mix(g[7], warm, 0.45) : null));
  part(p, (l) => l.blob([[2, 28], [6, 21], [14, 19], [30, 20], [39, 24], [44, 29], [24, 31]], g[3]).line([[8, 22], [16, 21]], g[5]).line([[26, 24], [34, 26]], g[2]), ink);
  part(p, (l) => l.poly([[18, 12], [25, 12], [27, 23], [16, 23]], g[8]).each((c, x) => (x > 22 ? g[6] : c)).rect(16, 15, 12, 3, g[3]).rect(16, 11, 11, 1, g[3]).rect(18, 5, 7, 6, warm).rect(23, 5, 2, 6, amber).poly([[17, 5], [21, 0], [25, 5]], g[3]), ink);

  // The trawler's wake, then the trawler.
  for (const [x, y, n, c] of [[70, 88, 16, g[8]], [74, 91, 22, g[7]], [84, 86, 14, g[7]], [66, 94, 14, g[7]], [90, 95, 12, g[6]], [100, 90, 10, g[6]]]) p.rect(x, y, n, 1, c);
  part(p, (l) => l.rect(33, 41, 2, 24, wood[3]).rect(62, 48, 2, 22, wood[3]), ink);
  p.line([[34, 42], [13, 67]], ink).line([[34, 43], [62, 49]], ink).line([[63, 50], [72, 68]], ink);
  part(p, (l) => l.rect(36, 53, 17, 18, g[8]).rect(36, 53, 17, 2, g[6]).rect(49, 55, 4, 16, g[7]).rect(33, 51, 22, 3, g[4]).rect(33, 51, 22, 1, g[6]), ink);
  for (const x of [38, 45]) p.rect(x, 57, 5, 5, ink).rect(x + 1, 58, 3, 3, warm);
  part(p, (l) => l.rect(56, 58, 6, 12, g[3]).rect(56, 60, 6, 3, amber).rect(56, 58, 2, 12, g[5]), ink);
  part(p, (l) => l.blob([[8, 67], [20, 71], [44, 72], [66, 71], [75, 69], [74, 80], [70, 89], [22, 89], [14, 81]], g[3]).each((c, x, y) => (y > 85 ? g[1] : y > 80 ? g[2] : x < 20 ? g[4] : c)).line([[9, 68], [20, 72], [44, 73], [66, 72], [75, 70]], g[8], 2).line([[16, 81], [72, 81]], g[5]), ink);
  part(p, (l) => l.ring(28, 77, 2.4, 2.4, g[7], 0, 1), null);
  for (const x of [48, 58, 68]) part(p, (l) => l.oval(x, 76, 2, 3, g[1]).ring(x, 76, 2, 3, g[5]), null);
  // The skipper on the after deck, looking back.
  part(p, (l) => l.rect(66, 63, 5, 7, amber).rect(69, 63, 2, 7, '#b96f2f').rect(66, 59, 5, 4, '#d9b79c').rect(65, 57, 8, 2, amber).rect(67, 55, 4, 2, amber).line([[69, 66], [74, 63]], '#b96f2f'), ink);
  p.dot(70, 60, ink);
  // Its bow wave, and the smoke.
  p.rect(20, 90, 56, 2, ink);
  part(p, (l) => l.blob([[2, 88], [5, 82], [11, 79], [15, 82], [18, 87], [26, 89], [30, 92], [16, 94], [4, 93]], g[8]).blob([[34, 91], [44, 89], [56, 91], [44, 93]], g[8]).blob([[58, 91], [68, 88], [80, 90], [70, 93]], g[8]).each((c, x, y) => (y > 90 ? g[7] : c)).line([[8, 84], [12, 83], [14, 87]], g[6]), g[2]);
  for (const [x, y, r] of [[62, 50, 4], [70, 44, 5], [80, 39, 6], [92, 35, 5], [102, 32, 3]]) part(p, (l) => l.oval(x, y, r, r * 0.8, g[6]).oval(x - 1, y - 1, r * 0.6, r * 0.4, g[7]), g[3]);

  // What the hole has got so far: a bath duck, a chair and a barrel.
  part(p, (l) => l.blob([[205, 88], [214, 87], [221, 88], [228, 84], [227, 92], [220, 96], [209, 95]], warm).each((c, x, y) => (y > 92 ? amber : c)).oval(209, 83, 5, 5, warm).poly([[205, 82], [199, 84], [205, 86]], '#d2622e').line([[214, 90], [219, 92], [223, 89]], amber), ink);
  p.rect(207, 81, 2, 2, ink).line([[201, 97], [230, 97]], g[8]);
  part(p, (l) => l.line([[229, 29], [235, 50]], wood[5], 2).line([[242, 26], [247, 47]], wood[5], 2).line([[230, 31], [242, 28]], wood[6], 2).line([[232, 38], [244, 35]], wood[6], 2).line([[236, 54], [237, 61]], wood[3], 2).line([[244, 57], [245, 64]], wood[4], 2).line([[255, 53], [256, 60]], wood[3], 2).poly([[234, 50], [248, 46], [257, 51], [244, 56]], wood[6]).line([[235, 52], [244, 57], [257, 53]], wood[4]), ink);
  p.line([[231, 63], [241, 63]], g[8]).line([[240, 66], [259, 66]], g[8]).line([[251, 62], [259, 62]], g[8]);
  part(p, (l) => l.oval(134, 38, 7, 4.4, wood[4], 0.3).line([[130, 33], [129, 40]], g[2]).line([[137, 35], [136, 43]], g[2]).line([[128, 36], [138, 38]], wood[6]), ink);
  // Gulls, well above it all.
  for (const [x, y] of [[128, 9], [140, 14], [120, 16]]) p.line([[x - 4, y - 2], [x, y], [x + 4, y - 2]], g[8]);
  return p;
};
