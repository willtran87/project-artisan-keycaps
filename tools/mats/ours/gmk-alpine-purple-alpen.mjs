// Our own: the evening train over the viaduct, seen by an ibex who knows a shorter way.
import { Pic, bands, hash, noise } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'An ibex on a rock watching a little mountain train cross a tall stone viaduct in the purple evening.';

const { abs, hypot, max, min, round, sin } = Math;
const dusk = ['#262338', '#3d3a55', '#504c70', '#65618a', '#8683a6', '#aaa8c0', '#c9c7d8', '#e8e6ee'], glow = '#e9c7b8', lamp = '#f4d79a', ink = '#1d1a2c';

/** A snowy peak. `c` is lit, lit rib, shaded rib, shaded. */
function peak(p, x, top, foot, left, right, c, seed, cap = 2) {
  for (let y = top; y < foot; y++) {
    const d = y - top, t = d / (foot - top), jag = (s) => (noise(d / 5, seed * 3 + s, seed) - 0.5) * 8 * min(1, t * 5), a = round(x - left * t ** 1.1 + jag(1)), b = round(x + right * t ** 1.1 + jag(2)), spine = x + 5 * sin(d / 8 + seed) * min(1, t * 3) + d * 0.12;
    for (let u = a; u <= b; u++) { const lit = u < spine, q = lit ? (u - x) + d * left / (foot - top) : (x - u) + d * right / (foot - top), rib = noise(q / 4.6, d / 11, seed + (lit ? 1 : 2)), white = rib > 0.12 + t * cap * 0.5; p.dot(u, y, lit ? (white ? c[0] : c[1]) : white ? c[2] : c[3]); }
  }
}

export default (w, h) => {
  const p = new Pic(w, h, bands([dusk[3], '#7d789c', dusk[4], '#a79fb8', '#c9b3bd', glow], (x, y) => y / 66 + 0.02 * sin(x / 30), { soft: 0.5 }));
  // The range at the back: a long broken wall of it.
  const pale = [dusk[7], dusk[5], dusk[6], dusk[5]], mid = [dusk[7], dusk[4], dusk[5], dusk[3]];
  for (const [x, y, n] of [[108, 34, 30], [142, 28, 30], [180, 32, 32], [246, 34, 34], [214, 24, 36]]) peak(p, x, y, 84, n + 10, n + 8, pale, x, 1.6);
  peak(p, 74, 10, 90, 78, 44, mid, 6, 1.4); peak(p, 20, 26, 90, 40, 46, mid, 9, 1.4);
  // Forest on the slopes, two rows of it, and a pasture far down with a church.
  const wood = (y0, y1, c, high, seed) => { for (let x = -2; x < w + 3; x += 3) { const y = round(y0 + (y1 - y0) * x / w + 5 * sin(x / 21 + seed) + hash(x, seed, 1, 1) * 3), n = high * (0.7 + hash(x, seed, 2, 1) * 0.6); p.poly([[x, y - n], [x + n * 0.32, y + 1], [x - n * 0.32, y + 1]], c).rect(x - 2, y, 5, h, c); } };
  wood(76, 66, dusk[4], 8, 1); wood(88, 78, dusk[3], 10, 4);
  p.blob([[104, 118], [112, 98], [140, 90], [176, 92], [204, 102], [210, 118]], '#8a8f9c'); p.blob([[120, 118], [126, 102], [146, 96], [172, 98], [190, 108], [192, 118]], '#9fa3ad');
  const house = (x, y, n) => part(p, (l) => l.rect(x, y - 5, n, 5, dusk[7]).rect(x + n - 2, y - 5, 2, 5, dusk[5]).poly([[x - 2, y - 5], [x + n / 2 - 0.5, y - 9], [x + n + 1, y - 5]], dusk[1]).rect(x + 2, y - 4, 2, 2, lamp), dusk[1]);
  house(113, 109, 9); house(177, 105, 10); house(150, 113, 9); house(186, 113, 9);
  part(p, (l) => l.rect(146, 90, 5, 13, dusk[7]).rect(149, 90, 2, 13, dusk[5]).poly([[145, 90], [148.5, 79], [152, 90]], dusk[1]).rect(147, 93, 2, 2, lamp).rect(151, 97, 9, 6, dusk[7]).poly([[151, 97], [153, 93], [160, 93], [161, 97]], dusk[1]), dusk[1]);

  // The viaduct: tall arches in cut stone, and the shadow inside each of them.
  const deck = 64, first = 70, pitch = 31;
  part(p, (l) => {
    l.rect(first, deck, w, h, dusk[5]);
    for (let i = 0; i < 40; i++) { const x = first + 2 + (i * 37) % 186, y = deck + 7 + (i % 3 ? (i % 2) * 3 : (i * 5) % 44); l.rect(x, y, 4, 1, dusk[4]); }
    for (let i = 0; i < 7; i++) {
      const x = first + 6 + i * pitch, r = 12, cx = x + r;
      for (let y = deck + 9; y < h; y++) for (let u = x - 3; u <= min(w - 1, x + 26); u++) { const d = y < deck + 9 + r ? hypot(u - cx, y - deck - 9 - r) : abs(u - cx); if (d <= r) l.px[y * w + u] = d > r - 3 && u < cx ? dusk[2] : null; else if (d < r + 1.6 && y < deck + 9 + r) l.dot(u, y, dusk[7]); }
      l.rect(x + 25, deck + 14, 1, h, dusk[7]).rect(x + 29, deck + 14, 2, h, dusk[3]);
    }
    l.rect(first, deck, w, 3, dusk[7]).rect(first, deck + 3, w, 2, dusk[3]);
  }, ink);

  // The train, on its way down.
  const plum = ['#5d2f4a', '#7c4060', '#9c5877'];
  const car = (x, n, cab) => {
    part(p, (l) => {
      if (cab) l.poly([[x, 61], [x, 55], [x + 4, 46], [x + n, 46], [x + n, 61]], plum[1]); else l.rect(x, 46, n, 16, plum[1]);
      l.each((c, u, y) => (y < 48 ? dusk[6] : y < 55 ? dusk[7] : y === 55 ? plum[2] : y > 59 ? plum[0] : c));
      for (let u = x + (cab ? 11 : 4); u < x + n - 5; u += 8) l.rect(u, 49, 6, 5, lamp).rect(u, 49, 6, 1, dusk[1]);
      if (cab) l.poly([[x + 3, 50], [x + 5, 48], [x + 8, 48], [x + 8, 54], [x + 2, 54]], dusk[1]).rect(x + 1, 57, 2, 2, lamp);
    }, ink);
    for (const u of [x + 6, x + 11, x + n - 12, x + n - 7]) p.oval(u, 62, 1.6, 1.6, ink);
  };
  p.line([[70, 38], [w, 38]], dusk[1]); for (let x = 86; x < w; x += 46) p.rect(x, 38, 1, 26, dusk[1]).rect(x - 3, 39, 7, 1, dusk[1]);
  p.line([[142, 45], [146, 39], [150, 45]], ink);
  car(120, 42, true); car(164, 44, false); car(210, 60, false);
  for (const [x, n] of [[131, 28], [168, 38], [214, 46]]) p.rect(x, 64, n, 1, lamp);

  // A rock at the edge of all this, and the ibex on it.
  const rock = part(p, (l) => l.poly([[-2, 84], [10, 80], [22, 78], [46, 79], [58, 82], [64, 88], [62, 96], [72, 104], [76, 117], [-2, 117]], dusk[3]), ink);
  rock.each((c, x, y) => { if (c === ink) return c; const n = noise((x + y * 0.6) / 7, y / 15, 6); return y < 83 + 2 * sin(x / 5) ? dusk[5] : n > 0.6 ? dusk[2] : n < 0.4 ? dusk[4] : x > 52 ? dusk[2] : c; }); p.put(rock);
  for (const x of [14, 27, 39, 52, 7, 60]) p.dots([[x, 80 + (x % 5)], [x + 1, 78 + (x % 5)], [x + 2, 79 + (x % 5)], [x + 3, 77 + (x % 5)], [x + 1, 80 + (x % 5)]], '#8a8f9c');
  const fur = ['#3a2f45', '#5b4a63', '#7f6b80', '#a8939f', '#cdbcc0'];
  part(p, (l) => { for (const [x, y] of [[17, 81], [41, 82]]) l.line([[x + 3, 64], [x + 1, 72], [x + 3, y]], fur[0], 3); }, ink);
  part(p, (l) => { for (const [x, y] of [[12, 80], [36, 81]]) l.line([[x + 1, 62], [x, 71], [x + 1, y]], fur[2], 4).rect(x, y - 1, 4, 2, ink); }, ink);
  const goat = part(p, (l) => l.blob([[8, 56], [12, 49], [24, 47], [36, 46], [43, 36], [48, 31], [54, 34], [53, 44], [48, 56], [44, 66], [34, 69], [20, 67], [11, 68]], fur[2]).line([[9, 54], [5, 58]], fur[1], 3), ink);
  goat.each((c, x, y) => (c === ink ? c : y > 62 + sin(x / 5) ? fur[4] : y > 58 + sin(x / 5) ? fur[1] : y < 51 - max(0, x - 40) * 1.6 + 1.2 * sin(x / 4) || (x < 46 && y < 48) ? fur[3] : x > 45 && y > 44 ? fur[1] : c)); p.put(goat);
  part(p, (l) => l.curve([[52, 24], [44, 13], [30, 12], [21, 22]], dusk[4], [4, 4, 3, 1]), ink);
  part(p, (l) => l.blob([[46, 30], [50, 24], [56, 25], [62, 32], [67, 37], [65, 41], [59, 41], [51, 39]], fur[2]).poly([[61, 35], [68, 37], [65, 42], [60, 41]], fur[4]).poly([[57, 41], [61, 41], [58, 48]], fur[1]), ink);
  const horn = part(p, (l) => l.curve([[55, 25], [49, 12], [36, 8], [24, 15], [20, 26]], dusk[6], [6, 6, 5, 3, 1]), ink);
  horn.each((c, x, y) => (c === ink ? c : Math.floor(Math.atan2(y - 28, x - 38) * 14 + 99) % 3 === 0 ? dusk[4] : y < 11 ? dusk[7] : c)); p.put(horn);
  part(p, (l) => l.poly([[48, 30], [40, 28], [44, 33]], fur[1]), ink);
  p.rect(56, 30, 2, 2, ink).dot(56, 30, dusk[7]).dot(66, 38, ink);
  return p;
};
