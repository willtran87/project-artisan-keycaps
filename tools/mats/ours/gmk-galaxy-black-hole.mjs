// Our own: the place where they end up, and not only the stars.
import { Pic, shades } from '../kit.mjs';
import { part, stars } from '../bits.mjs';

export const shows = 'Everything that was ever lost, socks, springs, pens and one keycap, circling a black hole on a bright disc.';

const ink = '#050505', white = '#f2f2f2', g = ['#050505', '#141414', '#242424', '#3a3a3a', '#565656', '#747474', '#8f8f8f', '#b4b4b4', '#d6d6d6', '#f2f2f2'], teal = shades('#3f9a9c');
const { sin, hypot, atan2, floor, max, min } = Math;
const cx = 172, cy = 46, flat = 0.3;

export default (w, h) => {
  const p = new Pic(w, h, ink);
  stars(p, 150, [g[6], white, g[4]], 40);
  // The disc: bright by the hole, dark at its edge, in streaks that wind inwards. It leans a little.
  const at = (x, y) => { const u = x - cx, v = (y - cy + u * 0.07) / flat; return [hypot(u, v), atan2(v, u)]; };
  const disc = (x, y) => { const [r, a] = at(x, y); if (r < 24) return null; const t = (r < 33 ? 9.4 : 8.8 - (r - 33) * 0.057) + (r < 33 ? 0 : 0.95 * sin(r * 0.27 - 2 * a) + 0.65 * sin(r * 0.71 - 3 * a + 1)) - max(0, r - 135) * 0.06; return t < 1 ? null : g[min(9, floor(t))]; };
  p.all((x, y) => (at(x, y)[1] <= 0 ? disc(x, y) : null));
  // Its light bent up and over the hole, then the hole itself.
  p.oval(cx, cy - 1, 27, 27, g[6]).oval(cx, cy - 1, 26, 26, g[8]).oval(cx, cy - 1, 24, 24, white).oval(cx, cy - 1, 21, 21, g[7]).oval(cx, cy - 1, 19.6, 19.6, g[3]).oval(cx, cy - 1, 18, 18, white).oval(cx, cy - 1, 17, 17, ink);
  p.all((x, y) => (at(x, y)[1] > 0 ? disc(x, y) : null));

  // Small things far round the back: a planet with a ring, a moon, a letter, a coin.
  part(p, (l) => l.line([[93, 21], [108, 15]], g[8]).oval(100, 18, 4, 4, (x, y) => (x + y > 119 ? g[5] : white)).line([[96, 21], [104, 17]], g[8]), ink);
  part(p, (l) => l.oval(226, 12, 3, 3, (x, y) => (x + y > 239 ? g[4] : g[8])), ink);
  part(p, (l) => l.poly([[134, 6], [146, 8], [145, 15], [133, 13]], white).line([[134, 7], [139, 11], [145, 9]], g[5]), ink);
  part(p, (l) => l.oval(248, 28, 3.4, 2.2, g[7]).oval(248, 27, 3.4, 2.2, white), ink);

  // The odd sock, already being pulled long.
  part(p, (l) => l.poly([[20, 42], [33, 38], [40, 56], [58, 60], [70, 59], [72, 64], [58, 69], [40, 68], [29, 62]], white).each((c, x, y) => { const k = floor((x * 0.35 + y - 46) / 4); return y < 60 && x < 41 ? (k % 2 ? g[4] : white) : x > 60 ? g[4] : y > 65 ? g[7] : white; }).poly([[19, 41], [33, 37], [34, 41], [21, 45]], g[8]), ink);
  // A pencil with its end chewed.
  part(p, (l) => l.poly([[72, 78], [104, 86], [103, 91], [71, 83]], g[7]).line([[72, 79], [104, 87]], white).line([[71, 82], [103, 90]], g[5]).poly([[103, 86], [114, 92], [102, 91]], white).line([[103, 85], [102, 91]], g[5]).line([[111, 90], [114, 92]], g[3], 2).rect(66, 77, 6, 6, g[5]).rect(66, 77, 6, 2, g[8]), ink);
  // A switch spring.
  for (let k = 0; k < 6; k++) part(p, (l) => l.ring(26 + k * 4.4, 91 - k * 1.2, 2.4, 6, k % 2 ? white : g[8], 0.35), ink);
  // The keycap: the only thing here that somebody is still looking for.
  part(p, (l) => l.poly([[135, 83], [157, 80], [165, 101], [138, 105]], teal[2]).poly([[157, 80], [165, 101], [161, 102], [154, 95]], teal[1]).poly([[137, 81], [156, 78], [158, 94], [139, 97]], teal[4]).line([[137, 81], [156, 78]], teal[6]).line([[137, 81], [139, 96]], teal[5]), ink);
  p.stamp(141, 84, '\nwww..........\nw....ww..ww..\nww..w...w....\nw....w..w....\nwww.ww...ww..', { w: white });
  // A teaspoon, a house key, a pair of glasses and one mitten.
  part(p, (l) => l.line([[196, 80], [222, 92]], g[8], [2, 3]).line([[196, 79], [222, 91]], white).oval(190, 77, 7, 4.4, g[8], 0.45).oval(189.6, 76.6, 5, 2.8, g[6], 0.45), ink);
  part(p, (l) => l.oval(181, 104, 6, 5, g[7]).oval(180.6, 103.6, 5, 4, white).oval(180, 104, 2, 1.8, ink).rect(187, 103, 17, 3, white).rect(187, 105, 17, 1, g[6]).rect(196, 106, 2, 4, g[7]).rect(201, 106, 2, 3, g[7]), ink);
  part(p, (l) => l.ring(228, 64, 6, 5, white, 0, 2).ring(243, 60, 6, 5, white, 0, 2).line([[234, 62], [237, 61]], white, 2).line([[249, 58], [257, 50]], g[8], 2), ink);
  part(p, (l) => l.blob([[225, 104], [224, 92], [230, 83], [239, 82], [246, 89], [248, 101]], g[7]).blob([[246, 98], [250, 90], [255, 89], [256, 94], [249, 104]], g[7]).each((c, x, y) => (x < 230 || y < 86 ? g[8] : x > 243 && x < 248 ? g[6] : (x + y) % 6 === 0 && y % 3 === 0 ? g[5] : c)).poly([[224, 103], [249, 101], [250, 111], [226, 113]], white).rect(229, 104, 2, 8, g[6]).rect(235, 103, 2, 8, g[6]).rect(241, 103, 2, 8, g[6]).rect(247, 102, 2, 8, g[6]), ink);
  return p;
};
