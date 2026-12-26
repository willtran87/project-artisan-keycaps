// Our own: stardust put down the way it is done on a farm, from a low flying ship.
import { Pic, bands, shades } from '../kit.mjs';
import { hills, part, stars } from '../bits.mjs';

export const shows = 'An old farm ship dusting rows of star plants on a violet moon, with pink clouds rolling out behind it.';

const night = '#17192a', ink = '#0e0f1c', violet = shades('#4e2f68'), pink = shades('#914d78'), blue = shades('#2e456b'), pale = '#d8d4e0', white = '#f6f2f8', rose = '#d98aa6', gold = '#f3d9a0', steel = shades('#a9a6bd');
const { PI, cos, sin } = Math;

/** A star on a stalk. `r` is its size. */
function plant(p, x, y, r, i) {
  if (r < 1.6) { p.rect(x, y - 2, 1, 2, blue[3]).dot(x, y - 3, i % 3 ? pale : gold); return; }
  const n = Math.round(r * 2.4), top = y - n;
  if (r < 3) { p.rect(x, top, 1, n, blue[4]).dots([[x - 1, y - 2], [x + 1, y - 3]], blue[5]).dots([[x, top - 1], [x - 1, top], [x + 1, top], [x, top + 1]], pale).dot(x, top, i % 3 ? white : gold); return; }
  part(p, (l) => {
    l.rect(x, top, r > 6 ? 2 : 1, n, blue[4]).poly([[x, y], [x - r * 0.55, y - n * 0.2], [x - r * 0.95, y - n * 0.52], [x - r * 0.25, y - n * 0.34]], blue[5]).poly([[x + 1, y], [x + 1 + r * 0.55, y - n * 0.16], [x + 1 + r * 0.95, y - n * 0.44], [x + 1 + r * 0.25, y - n * 0.28]], blue[3]);
    if (i % 5 === 1) { l.oval(x + 0.5, top + r * 0.3, r * 0.42, r * 0.62, (u) => (u > x ? pink[4] : rose)).rect(x, top - r * 0.5, 1, 2, white); return; }
    l.poly(Array.from({ length: 16 }, (_, k) => { const a = -PI / 2 + (k / 16) * 2 * PI, q = k % 2 ? r * 0.4 : k % 4 ? r * 0.72 : k === 8 ? r * 0.8 : r * 1.2; return [x + 0.5 + q * cos(a), top + q * sin(a)]; }), (u, v) => (u - x + v - top > r * 0.3 ? (i % 3 ? steel[5] : rose) : i % 3 ? white : gold)).oval(x + 0.5, top, r * 0.2, r * 0.2, i % 3 ? gold : rose);
  }, ink);
}

export default (w, h) => {
  const p = new Pic(w, h, bands([night, night, '#1f2038', '#2a2547', violet[3], violet[4]], (x, y) => y / 64, { soft: 0.5 }));
  stars(p, 110, [steel[4], white, steel[2]], 12, (x, y) => y < 52);
  // A far moon, and hills on the edge of the land.
  part(p, (l) => l.oval(22, 20, 11, 11, (x, y) => (x + y > 50 ? blue[3] : x + y > 40 ? blue[4] : blue[5])).oval(18, 17, 2.4, 2, blue[3]).oval(25, 24, 3, 2.4, blue[2]).oval(24, 13, 1.4, 1.2, blue[3]), ink);
  hills(p, 58, 6, 40, blue[2], 4);
  hills(p, 62, 4, 30, blue[1], 9);

  // The field: furrows that all run to one point on the horizon.
  const vx = 96, vy = 58;
  p.rect(0, 64, w, h, (x, y) => { const s = (y - vy) / 57, k = (x - vx) / (s * 34), f = k - Math.floor(k); return f < 0.16 ? violet[1] : f < 0.5 ? violet[2] : f < 0.86 ? violet[3] : violet[4]; }).rect(0, 63, w, 1, violet[5]);

  // The farm: a dome and a silo, by the horizon at the left.
  part(p, (l) => l.oval(20, 63, 11, 11, (x, y) => (y > 63 ? null : x > 24 ? steel[2] : steel[4])).rect(17, 57, 6, 7, gold).rect(19, 57, 1, 7, ink), ink);
  part(p, (l) => l.rect(35, 47, 7, 17, pink[4]).rect(39, 47, 3, 17, pink[2]).oval(38, 47, 3, 3, pink[5]).rect(35, 53, 7, 1, pink[2]), ink);

  // The dust. It comes out of the ship thin and rolls over the field, higher and higher.
  const puff = (x, y, r) => [x, y, r], puffs = [];
  for (let i = 0; i < 5; i++) puffs.push(puff(112 + i * 5.5, 61 - i, 1.6 + i * 0.8));
  for (let i = 0; i < 26; i++) { const t = i / 25, x = 132 + t * 136; puffs.push(puff(x, 50 + 5 * sin(i * 1.9) - t * 8, 4 + t * 17 + 3 * sin(i * 2.7))); puffs.push(puff(x + 4, 58 + 4 * cos(i * 1.3), 4 + t * 13)); }
  const dust = p.layer(); for (const [x, y, r] of puffs) dust.oval(x, y, r, r * 0.86, violet[5]);
  dust.outline(ink);
  const shade = (dx, dy, k, c) => { const l = p.layer(); for (const [x, y, r] of puffs) l.oval(x + dx * r, y + dy * r, r * k, r * k * 0.86, c); for (let i = 0; i < l.px.length; i++) if (l.px[i] && dust.px[i] && dust.px[i] !== ink) dust.px[i] = l.px[i]; };
  shade(-0.05, -0.1, 0.9, pink[3]); shade(-0.1, -0.22, 0.74, pink[4]); shade(-0.14, -0.32, 0.56, pink[5]); shade(-0.18, -0.42, 0.36, rose); shade(-0.2, -0.52, 0.18, '#f0bccb');
  p.put(dust);
  stars(p, 60, [white, white, gold], 31, (x, y) => dust.has(x, y) && x > 140 && y > 20);

  // The ship: two wings, a glass hood, and a propeller that has nothing to push against.
  part(p, (l) => l.poly([[112, 30], [126, 16], [133, 16], [128, 34]], (x) => (x > 126 ? pink[2] : pink[4])).rect(118, 32, 19, 3, pink[3]), ink);
  part(p, (l) => l.blob([[62, 37], [66, 31], [78, 28], [96, 28], [118, 31], [132, 35], [130, 39], [112, 45], [84, 47], [68, 44]], bands([steel[6], steel[5], steel[4], steel[3], steel[2]], (x, y) => (y - 28) / 19, { soft: 0.4 })).rect(100, 26, 4, 24, (x, y) => (l.has(x, y) ? pink[y > 38 ? 3 : 4] : null)).rect(106, 26, 2, 24, (x, y) => (l.has(x, y) ? pink[y > 38 ? 3 : 4] : null)), ink);
  part(p, (l) => l.oval(88, 28, 9, 8, (x, y) => (y > 28 ? null : x < 84 ? blue[6] : blue[5])).rect(86, 23, 5, 5, rose).rect(86, 22, 6, 2, pink[2]).dot(87, 25, ink).rect(79, 28, 19, 1, steel[3]), ink);
  part(p, (l) => l.rect(70, 46, 2, 11, steel[3]).rect(98, 46, 2, 11, steel[3]).line([[71, 47], [98, 56]], steel[4]), ink);
  part(p, (l) => l.poly([[64, 44], [106, 44], [110, 48], [62, 48]], (x, y) => (y < 46 ? pink[5] : pink[3])), ink);
  part(p, (l) => l.poly([[62, 56], [104, 56], [108, 60], [60, 60]], (x, y) => (y < 58 ? pink[5] : pink[3])).rect(110, 57, 24, 2, steel[4]).rect(104, 57, 8, 2, steel[3]), ink);
  for (const x of [113, 119, 125, 131]) p.rect(x, 60, 2, 2, steel[5]);
  part(p, (l) => l.oval(62, 37, 4, 6, pink[4]).oval(61, 36, 2, 3, rose).rect(56, 36, 4, 3, steel[5]), ink);
  part(p, (l) => l.oval(56, 28, 1.4, 8, pale).oval(56, 46, 1.4, 8, steel[4]), ink);

  // The plants, small ones first.
  for (const s of [0.2, 0.28, 0.4, 0.6, 0.86]) for (let k = -9; k < 12; k++) { const x = Math.round(vx + (k + 0.66) * 34 * s), y = Math.round(vy + s * 57 + 2); if (x > -8 && x < w + 8) plant(p, x, y, s * 9.4, k + 20 + Math.round(s * 10)); }
  return p;
};
