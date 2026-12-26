// Our own: rain on the sea at night, and somebody who came out to look at it anyway.
import { Pic, bands, hash, mix, smooth } from '../kit.mjs';
import { part, stars } from '../bits.mjs';

export const shows = 'Somebody and a dog under a pink umbrella at the end of a pier, with rain falling on a dark purple sea.';

const ink = '#0b0b1e', deep = '#151530', night = '#242457', dusk = '#34347a', lilac = '#5a58a6', pale = '#9a95d2', white = '#e9e4f5', pink = '#ff62ab', rose = '#c93d8b', wine = '#7d2a70', blush = '#ffb3d6', wood = ['#1d1b40', '#2f2a5a', '#4b417c', '#6d5f9c'];

export default (w, h) => {
  const p = new Pic(w, h, bands([deep, deep, '#1c1c44', night, '#2c2c68'], (x, y) => y / 46, { soft: 0.4 }));
  // A hole in the clouds, with stars in it, and the clouds round that.
  stars(p, 90, [pale, white, lilac], 11, (x, y) => y < 40);
  const cloud = (y, high, c, lit, seed) => { let was = 99; for (let x = 0; x < w; x++) { const gap = 17 * Math.exp(-(((x - 172) / 36) ** 2)), top = y + gap - high * (0.4 * Math.abs(Math.sin(x / 17 + seed)) + 0.35 * Math.abs(Math.sin(x / 7.3 + seed * 2)) + 0.25 * Math.sin(x / 41 + seed)), t = Math.round(top); if (t > 45) continue; p.rect(x, t, 1, 46 - t, c).rect(x, t, 1, t < was ? 3 : 1, lit); was = t; } };
  p.rect(0, 0, w, 8, (x, y) => (y < 8 - 7 * Math.exp(-(((x - 178) / 40) ** 2)) + 2 * Math.sin(x / 9) ? night : null));
  cloud(24, 13, night, dusk, 1.2); cloud(34, 10, '#2c2c68', lilac, 4);

  // The town over the bay, only its lights, and what the water makes of them.
  p.rect(0, 46, w, h, bands(['#2c2c68', night, night, '#1c1c44', deep, deep], (x, y) => (y - 46) / 69, { soft: 0.6 }));
  for (let x = 0; x < w; x++) { const y = Math.round(43 - 4 * Math.abs(Math.sin(x / 23)) - 2 * Math.abs(Math.sin(x / 9))); p.rect(x, y, 1, 46 - y, ink); }
  p.rect(0, 46, w, 1, lilac);
  for (let i = 0; i < 30; i++) { const x = Math.round(4 + hash(i, 1, 6, 1) * 252), c = i % 4 === 0 ? pink : i % 4 === 1 ? blush : pale; p.rect(x, 42 + (i % 3), 1, 1, c); for (let k = 0; k < 3 + (i % 3); k++) p.rect(x - (k % 2), 48 + k * 2, 2, 1, i % 4 === 0 ? wine : dusk); }

  // Rings where the drops land, wider towards us.
  for (let i = 0; i < 54; i++) { const t = hash(i, 2, 6, 1) ** 0.8, x = hash(i, 3, 6, 1) * w, y = 53 + t * 60, r = 1.5 + t * 6; p.ring(x, y, r, r * 0.34, i % 3 ? dusk : lilac); if (r > 4.5) p.ring(x, y, r * 0.45, r * 0.16, lilac); if (i % 3 === 0) p.rect(x, y - 2 - t * 2, 1, 2, pale); }

  // The lamp's light on the air and on the sea.
  p.poly([[86, 24], [95, 24], [128, 74], [44, 74]], (x, y) => mix(p.get(x, y), pink, 0.17)).poly([[87, 24], [94, 24], [112, 74], [64, 74]], (x, y) => mix(p.get(x, y), pink, 0.17));
  for (let y = 80; y < 114; y += 2) { const n = 15 - Math.abs(y - 90) * 0.42 + 4 * Math.sin(y * 2.3); p.rect(Math.round(88 - n + 3 * Math.sin(y)), y, Math.max(3, Math.round(n * 1.7)), 1, y % 4 ? rose : wine); }

  // The pier on its posts, from the right edge out to here.
  for (const x of [58, 96, 136, 176, 216, 254]) { p.rect(x - 1, 79, 6, 26, ink).rect(x, 79, 4, 25, wood[1]).rect(x, 79, 1, 25, wood[3]); p.ring(x + 2, 104, 7, 2, lilac).rect(x, 107, 4, 1, wood[1]).rect(x + 1, 110, 3, 1, wood[1]); }
  for (const x of [58, 136, 216]) p.line([[x + 4, 82], [x + 36, 98]], wood[0], 2);
  part(p, (l) => { l.rect(48, 73, 220, 3, wood[3]).rect(48, 76, 220, 4, wood[2]); for (let x = 52; x < 260; x += 8) l.rect(x, 73, 1, 3, wood[1]); l.rect(48, 79, 220, 1, wood[1]).rect(48, 73, 74, 1, blush).rect(122, 73, 140, 1, pale); }, ink);
  // Its lamp.
  part(p, (l) => l.rect(108, 26, 2, 47, wood[3]).rect(109, 26, 1, 47, wood[1]).rect(106, 70, 6, 3, wood[2]).line([[108, 28], [104, 21], [97, 19], [91, 20]], wood[3], 2).poly([[86, 22], [89, 18], [93, 18], [96, 22]], wood[2]).rect(87, 22, 9, 2, white), ink);
  p.rect(88, 24, 7, 1, blush);

  // The hut at the ferry stop, with a cock on the roof to say where the wind is.
  part(p, (l) => {
    l.rect(196, 42, 48, 31, wood[1]); for (let y = 45; y < 73; y += 4) l.rect(196, y, 48, 1, wood[0]);
    l.rect(196, 42, 2, 31, wood[2]).rect(203, 49, 17, 13, ink).rect(204, 50, 15, 11, blush).rect(211, 50, 1, 11, ink).rect(204, 55, 15, 1, ink).rect(205, 57, 4, 4, rose).rect(228, 48, 11, 25, ink).rect(229, 49, 9, 24, wine).rect(231, 51, 5, 7, blush).rect(230, 62, 1, 2, blush);
  }, ink);
  part(p, (l) => { l.poly([[190, 43], [204, 28], [238, 28], [250, 43]], dusk).poly([[190, 43], [204, 28], [208, 28], [196, 43]], lilac); for (let i = 0; i < 6; i++) l.line([[211 + i * 5, 29], [204 + i * 8, 42]], night); l.rect(190, 42, 60, 2, lilac); }, ink);
  part(p, (l) => l.stamp(212, 12, `
......r........
.....rrw....w..
....ywpw...www.
.....rwwp.wwpw.
.....wwwwwwwp..
.....wwwppwww..
......wwwwww...
.......www.....
........w......
........w......
.....wwwwwww...
........w......
........w......
........w......
........w......`, { r: pink, w: pale, p: lilac, y: blush }), ink);
  for (const [x, y, n] of [[206, 77, 12], [208, 84, 9], [206, 88, 11], [210, 93, 6]]) p.rect(x, y + 5, n, 1, wine);

  // Crab pots and a buoy, waiting for better weather.
  part(p, (l) => { l.rect(152, 59, 20, 14, wood[1]).rect(158, 47, 16, 12, wood[1]); for (let i = 0; i < 5; i++) l.line([[152 + i * 4, 59], [156 + i * 4, 72]], wood[3]).line([[156 + i * 4, 59], [152 + i * 4, 72]], wood[3]); for (let i = 0; i < 4; i++) l.line([[158 + i * 4, 47], [161 + i * 4, 58]], wood[3]).line([[161 + i * 4, 47], [158 + i * 4, 58]], wood[3]); l.rect(152, 59, 20, 1, pale).rect(158, 47, 16, 1, pale); }, ink);
  part(p, (l) => l.oval(181, 68, 4, 4, rose).rect(178, 67, 7, 2, white).rect(180, 62, 2, 2, pale), ink);

  // Two of them at the end: a raincoat, a dog that is almost dry, and one very pink umbrella.
  part(p, (l) => l.line([[63, 71], [55, 72], [54, 83]], night, 4).line([[65, 72], [59, 74], [59, 86]], dusk, 4).rect(50, 82, 6, 4, white).rect(55, 85, 6, 4, white), ink);
  part(p, (l) => l.blob([[60, 74], [60, 62], [63, 55], [69, 55], [73, 62], [73, 74]], lilac).each((c, x) => (x > 69 ? dusk : x < 62 ? pale : c)).line([[65, 60], [58, 63], [59, 58]], lilac, 3), ink);
  part(p, (l) => l.oval(66, 51, 5, 5, '#d79a8c').poly([[62, 45], [70, 45], [73, 50], [72, 58], [68, 55], [67, 49], [62, 49]], ink), ink); p.rect(62, 51, 1, 2, ink);
  part(p, (l) => l.blob([[78, 74], [78, 66], [81, 61], [87, 62], [91, 69], [91, 74]], white).blob([[76, 58], [78, 54], [84, 53], [87, 57], [86, 62], [80, 63], [75, 61]], white).poly([[84, 53], [89, 54], [88, 62], [85, 60]], pale).each((c, x, y) => (x > 87 && y > 64 ? pale : c)).line([[91, 73], [96, 70]], white, 2), ink);
  p.rect(74, 59, 2, 2, ink).rect(79, 57, 1, 2, ink).rect(79, 63, 7, 1, pink);
  p.rect(58, 32, 1, 30, ink).rect(59, 32, 1, 30, white).rect(60, 32, 1, 30, ink);
  part(p, (l) => {
    l.poly([...smooth([[34, 44], [38, 32], [48, 24], [60, 21], [72, 24], [82, 32], [86, 44]]), [79, 41], [73, 44], [66, 41], [60, 44], [54, 41], [47, 44], [40, 41]], pink);
    l.each((c, x, y) => { const t = (x - 60) / Math.sqrt(Math.max(4, (y - 20) * 26)); return t > 0.62 ? wine : t > 0.22 ? rose : t < -0.62 ? pink : t < -0.24 ? blush : pink; });
    l.rect(59, 18, 2, 3, white);
  }, ink);

  // A rowing boat with its cover on, tied to the last post.
  p.oval(24, 101, 21, 3, ink);
  part(p, (l) => l.blob([[4, 86], [10, 93], [24, 95], [38, 93], [45, 85], [42, 97], [35, 102], [13, 102], [7, 97]], wood[2]).each((c, x, y) => (y > 98 ? wood[1] : y > 95 ? wood[2] : wood[3])).blob([[5, 87], [14, 85], [25, 83], [36, 84], [44, 86], [36, 93], [24, 95], [12, 93]], dusk).line([[14, 87], [16, 92]], lilac).line([[25, 85], [25, 93]], lilac).line([[35, 86], [33, 92]], lilac), ink);
  p.curve([[43, 87], [50, 93], [58, 90]], pale).curve([[2, 104], [16, 106], [40, 105]], lilac);

  // The rain, all at one slant, and pink where the lamp catches it.
  for (let i = 0; i < 190; i++) { const x = (i * 47) % 268, y = (i * 29) % 113, long = 4 + (i % 3), lit = y > 24 && y < 72 && Math.abs(x - 88) < 6 + (y - 24) * 0.6; const under = x > 36 && x < 86 && y > 24 && y < 76; if (!under) p.line([[x, y], [x - long * 0.34, y + long]], lit ? blush : i % 4 ? lilac : pale); }
  for (const [x, y] of [[40, 33], [47, 26], [55, 21], [66, 21], [74, 26], [82, 34]]) p.dots([[x - 2, y - 2], [x, y - 3], [x + 2, y - 2]], blush);
  return p;
};
