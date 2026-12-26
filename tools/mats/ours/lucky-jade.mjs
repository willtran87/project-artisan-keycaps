// Our own: a jade carver at work, and the model, who has held the pose since breakfast.
import { Pic, bands, noise } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A jade carver chipping a big toad out of a boulder, while the real toad sits for it on a red cushion.';

const { max, round, sin } = Math;
const sky = '#eef2c4', jade = ['#2c3326', '#3c4430', '#55613f', '#697352', '#87a077', '#abca98', '#cfe2b0', '#e9f3cf'], ink = '#23291d', red = ['#7c2c22', '#a33f31', '#c4523c', '#df7d5c'], wood = ['#4a3826', '#6b5236', '#8c6d47', '#ad8d5e', '#cdb07c'], wall = ['#b9bd8b', '#cfd3a0', '#dfe4b3', sky], skin = ['#b98560', '#dcb08a', '#eecba6'], bone = '#f8f6df', gold = '#e3b954';

/** A toad from the side, looking right, `k` times 36 dots long, standing on (x, y). `c` is five tones from dark to light. */
function toad(p, x, y, k, c, flip = false) {
  const at = (list) => list.map(([u, v]) => [x + (flip ? 36 - u : u) * k, y + v * k]), U = (u) => (flip ? 36 - (u - x) / k : (u - x) / k);
  const body = part(p, (l) => l.blob(at([[2, 0], [0, -8], [5, -15], [13, -20], [22, -23], [30, -22], [36, -17], [36, -11], [32, -6], [29, 0]]), c[2]), ink);
  body.each((v, i, j) => { if (v === ink) return v; const a = U(i), b = (j - y) / k; return a > 19 && b > -10.5 + (a - 28) ** 2 * 0.03 ? c[4] : b < -14 - a * 0.22 ? c[4] : b < -9 - a * 0.24 ? c[3] : a < 5 || b > -4 ? c[1] : v; }); p.put(body);
  // The eye on its bump, and a mouth that has nothing to add.
  const [[ex, ey]] = at([[28, -22]]);
  part(p, (l) => l.oval(ex, ey, 3.6 * k, 3.4 * k, c[3]).oval(ex + (flip ? 0.4 : -0.4) * k, ey, 2.3 * k, 2.2 * k, gold), ink);
  p.rect(round(ex - 1.5 * k), round(ey - 0.2 * k), round(3.2 * k), max(1, round(k)), ink);
  p.curve(at([[36, -14], [30, -11.5], [24, -12], [21, -14]]), ink);
  // Thigh, back foot, front leg.
  part(p, (l) => l.oval(...at([[10, -6]])[0], 8 * k, 5.6 * k, c[2]).each((v, i, j) => (j < y - 8.5 * k ? c[3] : j > y - 3 * k ? c[1] : v)), ink);
  part(p, (l) => l.poly(at([[6, -2.4], [18, -2.4], [21, 0.4], [6, 0.4]]), c[3]), ink);
  part(p, (l) => l.line(at([[28, -8], [26, -4], [27.4, -2.2]]), c[2], 3.4 * k).poly(at([[25, -2], [32, -2], [34, 0.4], [25, 0.4]]), c[3]), ink);
  for (const [u, v] of [[8, -13], [13, -16.5], [15, -12.5], [19, -18.5], [21, -15]]) { const [[a, b]] = at([[u, v]]); p.oval(a, b, 0.8 * k, 0.7 * k, c[1]).dot(a - (k > 1 ? 1 : 0), b - (k > 1 ? 1 : 0), c[4]); }
}

export default (w, h) => {
  // Plaster, with the morning on it.
  const p = new Pic(w, h, bands([wall[1], wall[2], wall[2], wall[1]], (x, y) => y / 90 + 0.02 * sin(x / 30), { soft: 0.5 }));
  // The window, wide open, and round green hills in the haze.
  const wx = 88, wy = 4, ww = 112, wh = 62;
  const view = p.layer().rect(wx, wy, ww, wh, bands(['#dbe6b5', sky, '#f6f8da'], (x, y) => (y - wy) / 34, { soft: 0.5 }));
  const hill = (y0, high, long, c, seed) => { for (let x = wx; x < wx + ww; x++) { const y = round(y0 - high * sin(x / long + seed) - 2 * noise(x / 5, seed, 3)); for (let j = y; j < wy + wh; j++) view.dot(x, j, j - y < 2 ? c[1] : j - y < 15 || (j - y < 18 && (x + j) % 2) ? c[0] : c[2]); } };
  hill(30, 9, 15, ['#d0deaa', '#dfe9bd', '#e6eec6'], 0.4); hill(40, 8, 19, ['#b5cb91', '#c8daa4', '#d6e3b2'], 3.2); hill(55, 7, 24, [jade[4], jade[5], jade[4]], 1.2);
  for (let i = 0; i < 16; i++) { const x = wx + 3 + i * 7.2, y = 56 - 7 * sin(x / 24 + 1.2) + (i % 3) * 3; view.oval(x, y, 3.4, 2.6, jade[2]).oval(x - 1, y - 1, 2, 1.4, jade[3]); }
  p.put(view);
  part(p, (l) => { l.rect(wx - 4, wy - 4, ww + 8, 4, wood[2]).rect(wx - 4, wy, 4, wh, wood[3]).rect(wx + ww, wy, 4, wh, wood[1]).rect(wx - 8, wy + wh, ww + 16, 5, wood[3]).rect(wx - 8, wy + wh, ww + 16, 1, wood[4]); }, ink);
  // A disc of jade hung up in it on a red cord.
  p.line([[180, 4], [180, 16]], red[2]);
  part(p, (l) => l.oval(180, 23, 7, 7, jade[5]).each((c, x, y) => (x + y > 207 ? jade[4] : x + y < 197 ? jade[7] : c)).oval(180, 23, 2, 2, sky), ink);
  part(p, (l) => l.rect(179, 31, 3, 3, red[3]).rect(178, 34, 5, 9, red[2]).rect(181, 34, 2, 9, red[1]), ink);

  // Shelves on the right: what is finished and not yet sold.
  for (const y of [30, 60]) part(p, (l) => l.rect(211, y, 52, 3, wood[3]).rect(211, y, 52, 1, wood[4]).rect(216, y + 3, 3, 5, wood[1]).rect(252, y + 3, 3, 5, wood[1]), ink);
  part(p, (l) => l.line([[223, 18], [222, 10], [226, 4]], wood[1]).line([[222, 12], [218, 7]], wood[1]).oval(217, 6, 2, 2, red[3]).oval(226, 4, 2, 2, red[2]).oval(223, 10, 1.6, 1.6, red[3]), ink);
  part(p, (l) => l.blob([[218, 29], [215, 24], [219, 19], [220, 15], [226, 15], [227, 19], [231, 24], [228, 29]], jade[5]).each((c, x) => (x < 219 ? jade[7] : x > 226 ? jade[3] : c)).rect(219, 14, 8, 2, jade[6]), ink);
  part(p, (l) => l.oval(246, 24, 7, 5, jade[6]).oval(239, 19, 4, 4, jade[6]).oval(240, 11, 1.4, 5, jade[6], 0.3).oval(244, 12, 1.4, 5, jade[5], 0.6).oval(253, 23, 2, 2, jade[7]).each((c, x, y) => (y > 26 ? jade[4] : c)), ink);
  p.rect(237, 18, 2, 2, red[1]).curve([[243, 24], [246, 21], [250, 24]], jade[4]);
  for (const [x, c] of [[222, 5], [236, 3], [250, 6]]) { const l = p.layer(); l.oval(x, 52, 6, 6.4, jade[c]).each((v, a, b) => ((a - x) ** 2 + (b - 52) ** 2 < 12 ? null : v)); l.px = l.px.map((v, i) => { const a = i % w, b = (i - a) / w; return v && (a - x) ** 2 + (b - 52) ** 2 < 12 ? null : v && a - x + b - 52 < -5 ? jade[7] : v; }); l.outline(ink); p.put(l); }

  // Tools on the wall at the left, each on its own nail.
  part(p, (l) => l.rect(4, 12, 58, 3, wood[2]).rect(4, 12, 58, 1, wood[4]), ink);
  for (const [x, n, c] of [[9, 13, 1], [18, 17, 2], [27, 11, 1]]) part(p, (l) => l.rect(x, 16, 3, n, wood[c]).rect(x, 16, 1, n, wood[c + 1]).rect(x, 16 + n, 3, 6, '#a9ad9a').rect(x + 1, 22 + n, 1, 2, bone), ink);
  p.ring(54, 24, 7, 7, ink, 0, 4).ring(54, 24, 7, 7, wood[3], 0, 2);

  // The carver: grey hair in a knot, round glasses, an apron.
  part(p, (l) => l.blob([[16, 94], [18, 68], [27, 56], [42, 53], [55, 58], [61, 72], [60, 94]], jade[2]).each((c, x, y) => (x < 24 + (y - 56) * -0.05 ? jade[3] : x > 54 ? jade[1] : c)), ink);
  part(p, (l) => l.poly([[34, 62], [54, 62], [57, 90], [32, 90]], bone).each((c, x) => (x > 51 ? wall[2] : c)).line([[36, 62], [38, 54]], bone, 2).line([[52, 62], [48, 55]], bone, 2), ink);
  part(p, (l) => l.oval(29, 35, 4, 4, '#b9bcae').rect(31, 32, 2, 7, red[2]), ink);
  part(p, (l) => l.blob([[34, 47], [33, 36], [38, 29], [48, 29], [54, 35], [55, 41], [58, 44], [55, 46], [54, 52], [46, 56], [38, 53]], skin[1]).each((c, x, y) => (x < 41 && y > 44 ? skin[0] : c)), ink);
  part(p, (l) => l.blob([[33, 46], [31, 35], [37, 27], [48, 26], [55, 32], [48, 34], [42, 36], [40, 44], [37, 49]], '#d5d8c6').each((c, x, y) => (y > 38 ? '#b9bcae' : c)), ink);
  part(p, (l) => l.ring(50, 40, 3, 3, gold).line([[47, 40], [40, 41]], gold), null);
  p.rect(50, 40, 2, 2, ink).line([[48, 35], [53, 35]], '#b9bcae').line([[50, 50], [54, 49]], red[1]).line([[44, 46], [45, 49]], skin[0]);

  // The bench, with a lit edge, chips on it, and drawers that stick.
  part(p, (l) => l.rect(-2, 86, w + 4, 15, wood[3]).rect(-2, 86, w + 4, 1, wood[4]).rect(-2, 101, w + 4, 16, wood[1]).rect(-2, 101, w + 4, 2, wood[2]), ink);
  for (const [x, y, n] of [[10, 90, 40], [70, 97, 60], [150, 98, 46], [206, 91, 44], [120, 94, 22]]) p.rect(x, y, n, 1, wood[2]);
  for (const x of [22, 96, 170, 236]) part(p, (l) => l.rect(x, 105, 40, 14, wood[2]).rect(x, 105, 40, 1, wood[3]).rect(x + 17, 109, 6, 2, gold), wood[0]);

  // The boulder, and the toad that is halfway out of it.
  p.oval(118, 91, 44, 3, wood[1]);
  toad(p, 86, 90, 2, [jade[1], jade[3], jade[4], jade[5], jade[6]]);
  // What is still stone: rough planes, a red line where the next cut goes, and marks of the chisel.
  const stone = ['#5d5a3f', '#7f7b55', '#9c976b', '#bdb886'], split = (y) => 104 + (y - 40) * 0.12 + 3 * ((y >> 2) % 2) + 2 * sin(y / 7), whole = p.layer(), lump = p.layer();
  whole.poly([[80, 91], [75, 74], [80, 56], [92, 42], [108, 36], [124, 38], [130, 91]], stone[2]).poly([[80, 56], [92, 42], [108, 36], [104, 48], [90, 60]], stone[3]).poly([[75, 74], [80, 56], [90, 60], [88, 78]], stone[2]).poly([[80, 91], [75, 74], [88, 78], [96, 91]], stone[0]).poly([[88, 78], [90, 60], [104, 48], [130, 50], [130, 91], [96, 91]], stone[1]);
  for (const [x, y] of [[96, 56], [101, 62], [94, 66], [103, 72], [97, 78], [104, 84], [108, 78], [86, 50], [98, 44], [82, 66], [92, 72], [106, 56]]) whole.line([[x, y], [x + 4, y - 3]], x % 2 ? stone[0] : stone[3]);
  whole.curve([[104, 37], [96, 50], [98, 66], [94, 82], [98, 91]], red[2]);
  lump.put(whole, 0, 0, { only: (x, y) => x <= split(y) }).outline(ink); p.put(lump);

  // The model, on the good cushion.
  p.oval(192, 95, 24, 2, wood[1]);
  part(p, (l) => l.blob([[170, 92], [172, 87], [192, 85], [212, 87], [214, 92], [208, 95], [176, 95]], red[2]).each((c, x, y) => (y > 92 ? red[1] : y < 88 ? red[3] : c)).rect(168, 93, 3, 3, gold).rect(213, 93, 3, 3, gold), ink);
  toad(p, 171, 87, 1.15, ['#4f4c2e', '#6f6a3c', '#968d4a', '#b5ab60', '#e0d8a0'], true);

  // Both hands at work.
  const hand = (x, y) => part(p, (l) => l.oval(x, y, 3.4, 3, skin[1]).rect(x - 2, y + 2, 5, 1, skin[0]), ink);
  part(p, (l) => l.line([[70, 63], [83, 58]], '#a9ad9a', 2).line([[62, 66], [71, 63]], wood[2], 3), ink);
  part(p, (l) => l.line([[26, 68], [40, 80], [60, 70]], jade[3], [9, 9, 7]).rect(58, 65, 3, 9, jade[4]), ink); hand(65, 67);
  part(p, (l) => l.line([[67, 50], [72, 34]], wood[3], 2).poly([[63, 27], [79, 31], [77, 39], [61, 35]], wood[2]).poly([[63, 27], [79, 31], [78, 33], [62, 29]], wood[4]), ink);
  part(p, (l) => l.line([[55, 66], [63, 61], [66, 53]], jade[2], [7, 6]).line([[63, 52], [69, 53]], jade[4], 2), ink); hand(67, 48);
  for (const [x, y] of [[80, 50], [84, 46], [76, 54], [87, 51]]) p.rect(x, y, 2, 1, jade[7]);

  // Chips, a bowl of water for the grinding, tea, and the plan of the thing.
  for (const [x, y] of [[74, 94], [82, 97], [90, 95], [101, 97], [112, 95], [66, 92], [126, 97], [138, 95], [150, 96]]) p.dots([[x, y], [x + 1, y], [x + 1, y - 1], [x + 2, y]], x % 4 ? jade[5] : stone[3]);
  part(p, (l) => l.poly([[6, 91], [38, 89], [42, 98], [8, 100]], bone), ink);
  p.curve([[13, 97], [14, 93], [20, 92], [28, 91], [33, 94], [33, 97]], red[2]).line([[12, 97], [36, 96]], wall[0]).dot(28, 93, ink);
  part(p, (l) => l.poly([[224, 85], [244, 85], [241, 95], [227, 95]], jade[6]).each((c, x) => (x > 238 ? jade[4] : x < 228 ? jade[7] : c)).rect(224, 85, 20, 2, '#8fb8a4'), ink);
  part(p, (l) => l.line([[240, 86], [250, 76]], wood[2], 2), ink);
  return p;
};
