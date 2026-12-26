// Our own: the last train, a few minutes late, and nobody waiting who minds.
import { Pic, bands, noise, shades } from '../kit.mjs';
import { part, stars } from '../bits.mjs';

export const shows = 'Ghosts with their luggage on a platform above the fog, and the night train coming in on a viaduct.';

const ink = '#180b2b', night = '#22123c', deep = '#30194d', dusk = '#43306f', violet = '#574c92', mauve = '#7262a2', lilac = '#8d77ad', haze = '#b3a0cb', pale = '#d8cbe7', white = '#f2f0f6', lamp = '#ffe0a0', amber = '#e0a25c', pink = '#d9789c', iron = shades('#4b3d7c');

/** A ghost: `k` is its size, `flip` where it looks. Its hem ends in the air. */
function ghost(p, x, y, k, flip = 1, more) {
  part(p, (l) => {
    l.blob([[x - 7 * k, y - 2], [x - 7 * k, y - 14 * k], [x - 5 * k, y - 23 * k], [x, y - 26 * k], [x + 5 * k, y - 23 * k], [x + 7 * k, y - 14 * k], [x + 7 * k, y - 2]], white);
    l.each((c, u, v) => (v > y - 5 + 2 * Math.sin((u - x) * 1.3 / k + 1) ? null : u > x + 3 * k + (v - y) * 0.05 ? haze : v > y - 9 ? pale : c));
  }, ink);
  for (const s of [-2.4, 1.6]) p.rect(x + s * k + flip * 2, y - 19 * k, 2, 3, ink);
  p.rect(x + flip * 2 - 1, y - 14 * k, 2, 2, ink).dot(x - 4 * k + flip * 2, y - 15 * k, pink).dot(x + 4 * k + flip * 2, y - 15 * k, pink);
  if (more) more(x, y);
}
const bag = (p, x, y, n, m, c, d) => part(p, (l) => l.rect(x + n / 2 - 2, y - m - 2, 5, 2, d).rect(x + n / 2 - 1, y - m - 1, 3, 1, ink).rect(x, y - m, n, m, c).rect(x, y - m, n, 1, haze).rect(x + 2, y - m, 1, m, d).rect(x + n - 3, y - m, 1, m, d), ink);

export default (w, h) => {
  const p = new Pic(w, h, bands([night, deep, deep, dusk, violet, mauve, lilac], (x, y) => y / 82, { soft: 0.7 }));
  stars(p, 80, [haze, white, mauve], 12, (x, y) => y < 48);
  // Long clouds, then the fog, with the tops of a town in it.
  for (const [x, y, n] of [[122, 18, 60], [140, 22, 78], [196, 11, 50], [218, 33, 60], [110, 37, 46]]) p.rect(x, y, n, 2, violet).rect(x + 6, y - 1, n - 18, 1, mauve).rect(x + 4, y + 2, n - 14, 1, dusk);
  const fog = (y0, high, long, c, seed) => { for (let x = 0; x < w; x++) { const t = Math.round(y0 - high * Math.abs(Math.sin(x / long + seed)) - 3 * noise(x / 9, seed, 2)); for (let y = t; y < h; y++) p.dot(x, y, y - t < 2 ? c[0] : c[1]); } };
  fog(64, 7, 17, [haze, lilac], 1);
  for (const [x, y, k] of [[105, 42, 5], [29, 50, 4], [76, 47, 4]]) p.poly([[x, y], [x + k, y + k * 2.4], [x + k, 90], [x - k, 90], [x - k, y + k * 2.4]], violet).rect(x, y - 4, 1, 5, violet).rect(x - 1, y - 2, 3, 1, violet).rect(x - 1, y + k * 2.4 + 4, 2, 4, lamp);
  for (const [x, n] of [[116, 9], [92, 8], [39, 9], [60, 8]]) p.poly([[x - n, 66], [x, 56], [x + n, 66], [x + n, 90], [x - n, 90]], mauve).rect(x - 1, 64, 2, 3, lamp);
  fog(76, 6, 13, [pale, haze], 4);

  // The viaduct.
  for (let x = 96; x < w; x++) for (let y = 91; y < h; y++) { const u = ((x - 108) % 38 + 38) % 38 - 19, open = Math.abs(u) < 14 && (y > 104 || (u / 14) ** 2 + ((y - 106) / 11) ** 2 < 1); p.dot(x, y, open ? (y > 108 + 2 * Math.sin(x / 5) ? haze : mauve) : u > 14 || u < -17 ? deep : dusk); }
  for (let x = 96; x < w; x += 9) p.rect(x, 93 + (x % 2) * 4, 5, 1, deep);
  part(p, (l) => l.rect(92, 87, w, 4, violet).rect(92, 87, w, 1, lilac), ink);
  for (let x = 118; x < w; x += 7) p.rect(x, 85, 4, 2, ink); p.rect(100, 84, w, 1, pale);

  // The train: a nose with two lamps, then carriages.
  p.poly([[126, 68], [84, 58], [84, 86], [126, 76]], (x, y) => { const d = Math.hypot(126 - x, (72 - y) * 0.8); return d < 15 || (d < 30 && (x + y) % 2) ? lamp : null; });
  const car = (x0, x1, nose) => part(p, (l) => {
    l.poly(nose ? [[x0 + 10, 40], [x1, 40], [x1, 79], [x0 - 1, 79], [x0 - 2, 66], [x0 + 3, 48]] : [[x0, 40], [x1, 40], [x1, 79], [x0, 79]], violet);
    l.each((c, x, y) => (y < 43 ? lilac : y < 45 ? mauve : y > 74 ? deep : y > 65 && y < 68 ? pale : c));
  }, ink);
  car(126, 206, true); car(210, 270, false);
  p.rect(207, 46, 3, 30, ink).rect(207, 50, 3, 1, violet).rect(207, 58, 3, 1, violet).rect(207, 66, 3, 1, violet);
  part(p, (l) => l.poly([[132, 47], [139, 47], [139, 60], [128, 60]], lamp), ink);
  for (const x of [161, 182, 217, 238]) part(p, (l) => l.rect(x, 47, 17, 13, lamp).rect(x, 47, 17, 2, white), ink);
  for (const x of [146, 201, 257]) part(p, (l) => l.rect(x - 2, 47, x === 201 ? 5 : 11, 28, mauve).rect(x, 50, x === 201 ? 2 : 7, 11, lamp), ink);
  part(p, (l) => l.oval(126, 72, 3, 3, white), ink); p.oval(126, 72, 1.4, 1.4, lamp);
  // Who is in it: a driver in a cap, a reader, two who wave, one asleep.
  p.oval(135, 57, 3, 4, white).rect(131, 58, 9, 2, lamp).rect(131, 52, 6, 2, deep).rect(132, 50, 5, 2, pink).dot(133, 55, ink).dot(135, 55, ink); p.rect(127, 61, 13, 1, ink);
  const rider = (x, y, looks = 1) => { p.oval(x, y, 3.4, 4, white).rect(x - 3, y + 2, 7, 59 - y - 1, white).rect(x + 2, y - 1, 2, 60 - y, pale); if (looks) p.rect(x - 2, y - 1, 1, 2, ink).rect(x + 1, y - 1, 1, 2, ink); else p.rect(x - 2, y, 2, 1, ink).rect(x + 1, y, 2, 1, ink); };
  rider(170, 53); p.rect(164, 55, 11, 5, haze).rect(169, 55, 1, 5, ink).rect(165, 57, 3, 1, ink).rect(171, 57, 3, 1, ink);
  rider(187, 53); p.line([[182, 53], [184, 57]], white, 2); rider(195, 55);
  rider(222, 56, 0); p.oval(246, 54, 3.4, 4, deep).poly([[243, 52], [243, 47], [246, 50]], deep).poly([[246, 50], [249, 47], [249, 52]], deep).rect(243, 56, 7, 4, deep).dot(245, 53, lamp).dot(248, 53, lamp);
  for (const x of [140, 152, 188, 198, 222, 234]) part(p, (l) => l.oval(x, 81, 3, 3, iron[3]).dot(x, 81, haze), ink);

  // The platform, its roof and its lamps.
  part(p, (l) => { l.poly([[-2, 88], [98, 88], [106, 116], [-2, 116]], lilac); l.each((c, x, y) => (y < 91 ? pale : y < 94 ? ((x + y) % 8 < 4 ? amber : lamp) : y < 95 ? ink : (y - 95) % 7 === 6 || (x + (Math.floor((y - 95) / 7) % 2) * 9) % 18 === 0 ? violet : c)); }, ink);
  for (const x of [10, 88]) part(p, (l) => l.rect(x, 24, 4, 64, iron[3]).rect(x, 24, 1, 64, iron[5]).rect(x - 2, 84, 8, 4, iron[2]).rect(x - 1, 38, 6, 2, iron[5]).curve([[x + 4, 38], [x + 12, 34], [x + 15, 26]], iron[4], 2).curve([[x - 1, 38], [x - 9, 34], [x - 12, 26]], iron[4], 2).ring(x + 8, 29, 2, 2, iron[4]).ring(x - 5, 29, 2, 2, iron[4]), ink);
  part(p, (l) => { l.poly([[-2, 8], [100, 8], [116, 22], [-2, 22]], iron[2]); for (let x = 2; x < 112; x += 8) l.line([[x - 6, 8], [x, 22]], iron[1]); l.rect(-2, 22, 119, 3, iron[4]); for (let x = 0; x < 116; x += 6) l.poly([[x, 25], [x + 5, 25], [x + 2.5, 29]], x % 12 ? pale : lilac); }, ink);
  // A web in the corner, and its owner.
  p.line([[14, 40], [36, 28]], haze).line([[14, 48], [26, 28]], haze).curve([[14, 33], [19, 32], [21, 29]], haze).curve([[14, 41], [22, 37], [27, 30]], haze).line([[27, 33], [27, 45]], haze).rect(26, 45, 3, 3, ink).dots([[25, 44], [29, 44], [25, 48], [29, 48]], ink);
  // The clock, which has more hands than it needs.
  part(p, (l) => l.rect(53, 28, 2, 6, iron[4]).oval(53.5, 43, 10, 10, iron[4]).oval(53.5, 43, 8, 8, white), ink);
  for (let i = 0; i < 12; i++) p.dot(53.5 + 7 * Math.sin((i * Math.PI) / 6), 43 - 7 * Math.cos((i * Math.PI) / 6), violet);
  for (const [x, y, c] of [[53, 38, ink], [57, 40, ink], [59, 45, violet], [51, 48, ink], [48, 42, violet]]) p.line([[53, 43], [x, y]], c); p.rect(53, 43, 2, 2, pink);

  // The queue.
  for (const x of [18, 40, 62, 82]) p.oval(x, 101, 8, 2, violet);
  bag(p, 23, 104, 11, 9, pink, '#8f4468');
  ghost(p, 17, 101, 1, 1);
  ghost(p, 40, 100, 1.18, 1, (x, y) => part(p, (l) => l.rect(x - 8, y - 30, 17, 2, deep).rect(x - 5, y - 40, 11, 10, deep).rect(x - 5, y - 33, 11, 2, pink).rect(x - 4, y - 40, 1, 7, violet), ink));
  ghost(p, 63, 102, 0.72, 1, (x, y) => { p.curve([[x + 5, y - 9], [x + 10, y - 22], [x + 8, y - 36]], ink); part(p, (l) => l.oval(x + 8, y - 42, 5, 6, pink).rect(x + 5, y - 45, 2, 3, white), ink); });
  ghost(p, 84, 101, 1.02, 1, (x, y) => part(p, (l) => l.line([[x - 5, y - 9], [x + 5, y - 9]], amber).poly([[x - 6, y - 12], [x + 7, y - 12], [x + 8, y - 5], [x - 7, y - 5]], '#c98f86').rect(x, y - 12, 1, 7, white), ink));
  bag(p, 90, 111, 14, 9, amber, '#9a6238');
  // A cat, travelling light.
  part(p, (l) => l.blob([[47, 111], [47, 104], [50, 99], [55, 99], [57, 105], [57, 111]], deep).poly([[48, 100], [48, 94], [51, 97], [54, 97], [57, 94], [57, 101], [53, 104], [49, 103]], deep).line([[47, 110], [42, 109], [41, 104]], deep, 2), ink);
  p.rect(50, 99, 1, 2, lamp).rect(54, 99, 1, 2, lamp);
  return p;
};
