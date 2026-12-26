// Our own: the night shift, and the people and birds who like the water warm.
import { Pic, bands, hash } from '../kit.mjs';
import { glints, hills, part, stars } from '../bits.mjs';

export const shows = 'A power station at night, steam over its cooling towers, and an angler and a heron across the river.';

const g = ['#04180e', '#062817', '#08341d', '#0a4225', '#0c4f2b', '#285840', '#3f7a58', '#6fa681', '#b0d3ac', '#e6f2cf'], ink = '#021009', amber = '#f4c65f', dusk = '#8f7a36', red = '#e4584a';

/** Half as wide as a cooling tower is at `t`, from its rim (0) to its foot (1). */
const waist = (r, t) => r * Math.sqrt(0.46 + 1.05 * (t - 0.28) ** 2) * 1.02;

export default (w, h) => {
  const p = new Pic(w, h, bands([g[0], g[1], g[2], g[3], g[4], g[5]], (x, y) => y / 90, { soft: 0.6 }));
  stars(p, 90, [g[7], g[9], g[5]], 11, (x, y) => y < 46);
  hills(p, 70, 7, 60, g[3], 6); hills(p, 77, 4, 40, g[2], 3);

  // Steam: round puffs that grow as they drift off to the left. Dark ones first, light ones on top.
  const puffs = []; for (const [x0, y0, r0, n, k] of [[222, 22, 13, 9, 1], [170, 34, 9, 9, 2]]) for (let i = 0; i < n; i++) puffs.push([x0 - i * (k === 1 ? 14 : 13) - 2 * i * hash(i, k, 1, 1), y0 - 3 - i * 3.1 + 5 * hash(i, k, 2, 2), r0 + i * 1.1 + 4 * hash(i, k, 3, 3)]);
  part(p, (l) => { for (const [x, y, r] of puffs) l.oval(x, y, r, r * 0.86, g[5]); for (const [x, y, r] of puffs) l.oval(x - r * 0.12, y - r * 0.14, r * 0.8, r * 0.66, g[6]); for (const [x, y, r] of puffs) l.oval(x - r * 0.22, y - r * 0.26, r * 0.55, r * 0.42, g[7]); for (const [i, [x, y, r]] of puffs.entries()) if (i % 9 < 4) l.oval(x - r * 0.1, y + r * 0.1, r * 0.4, r * 0.24, g[8]); }, g[2]);

  // The towers.
  const tower = (cx, top, foot, r) => {
    const l = p.layer(), at = (y) => waist(r, (y - top) / (foot - top)), tone = (x, y) => { const u = (x - cx) / at(y); return u < -0.72 ? g[6] : u < -0.3 ? g[8] : u < 0.12 ? g[7] : u < 0.55 ? g[6] : g[5]; };
    for (let y = top; y < foot - 6; y++) for (let x = Math.round(cx - at(y)); x <= cx + at(y); x++) l.dot(x, y, tone(x, y));
    for (const k of [0.2, 0.42, 0.66, 0.84]) for (let x = Math.round(cx - r * 1.2); x <= cx + r * 1.2; x++) { const y = Math.round(top + (foot - top) * k + 2.4 * Math.sqrt(Math.max(0, 1 - ((x - cx) / at(top + (foot - top) * k)) ** 2))); const i = g.indexOf(l.get(x, y)); if (i > 0) l.dot(x, y, g[i - 1]); }
    // It stands on slanting legs, and the light comes out between them.
    const a = at(foot - 6), b = at(foot); l.poly([[cx - a, foot - 6], [cx + a, foot - 6], [cx + b, foot], [cx - b, foot]], dusk); for (let i = 0; i <= 10; i++) { const u = -1 + i / 5; l.line([[cx + u * a, foot - 6], [cx + (u + 0.1) * b, foot]], g[2], 2).line([[cx + u * a, foot - 6], [cx + (u - 0.1) * b, foot]], g[2], 2); }
    l.oval(cx, top, at(top), 3, g[8]).oval(cx, top, at(top) - 2, 1.8, g[3]); l.outline(ink); p.put(l);
    for (const s of [-1, 0, 1]) p.rect(Math.round(cx + s * at(top) * 0.96), top - (s ? 1 : -3), 2, 2, red);
  };
  tower(222, 25, 84, 33); tower(170, 38, 84, 25);

  // The reactor under its dome, the hall with the turbines, and a chimney.
  part(p, (l) => l.rect(136, 28, 4, 56, g[6]).rect(136, 28, 1, 56, g[8]).rect(139, 28, 1, 56, g[5]).rect(136, 34, 4, 3, g[3]).rect(136, 42, 4, 3, g[3]), ink); p.rect(137, 26, 2, 2, red);
  part(p, (l) => l.oval(115, 56, 17, 16, g[7]).rect(98, 56, 35, 28, g[7]).each((c, x, y) => (y > 84 ? c : x < 101 ? g[6] : x < 110 ? g[8] : x < 119 ? g[7] : x < 127 ? g[6] : g[5])).rect(98, 57, 35, 2, g[4]).rect(98, 71, 35, 1, g[5]), ink); p.curve([[102, 50], [107, 44], [114, 41]], g[9]); part(p, (l) => l.oval(115, 65, 3, 3, amber), ink); p.rect(115, 62, 1, 7, ink).rect(112, 65, 7, 1, ink).rect(114, 37, 3, 3, ink).rect(115, 37, 1, 2, red);
  part(p, (l) => l.rect(38, 63, 66, 21, g[5]).rect(38, 63, 66, 2, g[7]).rect(38, 65, 3, 19, g[6]).rect(98, 65, 6, 19, g[3]).rect(50, 58, 8, 5, g[6]).rect(66, 58, 8, 5, g[6]).rect(82, 58, 8, 5, g[6]), ink); for (let i = 0; i < 9; i++) p.rect(44 + i * 6, 68, 4, 5, i === 5 ? g[2] : amber).rect(44 + i * 6, 68, 4, 1, dusk).rect(44 + i * 6, 77, 4, 3, i % 4 === 1 ? amber : g[3]);
  part(p, (l) => l.rect(132, 72, 26, 12, g[4]).rect(132, 72, 26, 1, g[6]), ink); for (const x of [136, 142, 148]) p.rect(x, 76, 3, 3, amber);

  // Pylons that carry it all away over the hills.
  const pylon = (x, foot, k, c) => { const y = foot - 46 * k, a = 6 * k; p.line([[x - a, foot], [x - 1, y + 14 * k], [x, y]], c).line([[x + a, foot], [x + 1, y + 14 * k], [x, y]], c); for (let i = 0; i < 4; i++) { const t = foot - i * 8 * k, u = a * (1 - i * 0.23); p.line([[x - u, t], [x + u - 1, t - 8 * k]], c).line([[x + u, t], [x - u + 1, t - 8 * k]], c); } for (const [q, r] of [[8, 11], [17, 8]]) p.line([[x - r * k, y + q * k], [x + r * k, y + q * k]], c).line([[x - r * k, y + q * k], [x, y + (q - 5) * k]], c).line([[x + r * k, y + q * k], [x, y + (q - 5) * k]], c).rect(x - r * k, y + q * k, 1, 3, amber).rect(x + r * k, y + q * k, 1, 3, amber); };
  for (const [q, r, y1] of [[8, 11, 61], [17, 8, 64]]) for (const s of [-1, 1]) { const a = [22 + s * r, 83 - 46 + q + 3], b = [44 + s * 3, y1]; p.curve([a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 5], b], g[7]).curve([a, [a[0] - 16, a[1] + 7], [a[0] - 34, a[1] - 3]], g[7]); }
  pylon(22, 84, 1, g[8]);

  // The river, with the whole of it upside down in it, in broken lines and darker.
  p.rect(0, 84, w, 2, g[1]).rect(0, 84, w, 1, g[6]);
  const above = p.layer().put(p); for (let y = 86; y < h; y++) { const up = Math.round(84 - (y - 85) * 1.9), slip = Math.round(1.6 * Math.sin(y * 1.9)); for (let x = 0; x < w; x++) { const c = above.get(Math.max(0, Math.min(w - 1, x + slip)), up), i = g.indexOf(c); p.dot(x, y, c === amber ? (y % 3 ? amber : dusk) : c === dusk ? dusk : c === red ? red : i < 0 ? g[1] : g[Math.max(0, i - (y % 4 === 3 ? 4 : 3))]); } }
  glints(p, 88, 113, [g[6], g[5], g[7]], 6, { n: 46 });

  // The bank on this side: somebody with a rod, a flask and all the time in the world.
  const bank = part(p, (l) => l.blob([[-20, 104], [20, 101], [52, 103], [78, 108], [96, 118], [-20, 130]], g[2]).blob([[190, 118], [212, 109], [240, 104], [280, 102], [280, 130]], g[2]), ink); for (let i = 0; i < 26; i++) { const x = hash(i, 1, 7, 7) * w, y = 104 + hash(i, 2, 7, 7) * 10; if (bank.has(Math.round(x), Math.round(y - 3))) p.line([[x, y], [x + 1, y - 3]], g[4]).line([[x + 2, y], [x + 3, y - 2]], g[5]); }
  p.line([[62, 92], [102, 72]], ink, 2).line([[62, 91], [102, 71]], amber).line([[102, 71], [106, 103]], g[7]).rect(105, 103, 3, 2, red).rect(103, 106, 7, 1, g[7]);
  part(p, (l) => l.line([[40, 107], [54, 96]], g[6], 1).line([[40, 96], [54, 107]], g[6], 1).rect(38, 84, 3, 14, red).rect(38, 95, 16, 3, red), ink);
  part(p, (l) => l.line([[45, 95], [58, 96]], g[5], 5).line([[58, 96], [59, 106]], g[5], 4).rect(57, 105, 7, 3, g[0]).blob([[41, 96], [41, 85], [45, 80], [51, 81], [53, 88], [52, 97]], g[6]).line([[48, 86], [55, 91], [62, 91]], g[7], 4).rect(61, 89, 3, 3, '#e9c08e'), ink);
  part(p, (l) => l.oval(48, 74, 5, 5, '#e9c08e').rect(42, 70, 9, 3, g[4]).blob([[42, 70], [44, 65], [51, 65], [53, 70]], g[4]).rect(51, 70, 6, 2, g[4]), ink); p.dot(51, 74, ink).line([[43, 69], [52, 69]], amber).rect(50, 77, 3, 1, ink);
  part(p, (l) => l.rect(26, 97, 6, 11, g[7]).rect(26, 97, 2, 11, g[9]).rect(26, 94, 6, 3, red), ink); part(p, (l) => l.rect(13, 100, 9, 8, g[6]).rect(13, 100, 9, 1, g[8]).curve([[13, 100], [17, 95], [21, 100]], g[7]), ink); p.line([[17, 100], [16, 96], [18, 97]], g[9]);
  // A heron, who has the better place, and reeds.
  part(p, (l) => l.line([[213, 98], [213, 110]], amber).line([[217, 98], [218, 110]], amber).blob([[204, 97], [210, 90], [219, 88], [222, 93], [217, 99], [209, 99]], g[8]).blob([[203, 98], [211, 92], [217, 94], [210, 99]], g[6]).line([[219, 91], [224, 85], [220, 79], [223, 73]], g[9], [4, 2.4]).oval(224, 72, 2.4, 2, g[9]).line([[226, 72], [235, 74]], amber, 1.5).line([[223, 70], [217, 72]], ink), ink); p.dot(225, 71, ink);
  for (let i = 0; i < 12; i++) { const x = [186, 191, 196, 234, 239, 243, 248, 252, 257, 2, 6, 10][i], n = 13 + hash(i, 3, 7, 7) * 13; p.curve([[x, 116], [x + 1, 116 - n * 0.6], [x + 4 - (i % 3) * 3, 116 - n]], i % 2 ? g[4] : g[5], [2, 1]); if (i % 3 === 1) part(p, (l) => l.rect(x + 3 - (i % 3) * 2, 112 - n, 2, 6, dusk), ink); }
  for (const [x, y] of [[72, 98], [80, 104], [198, 101], [236, 88], [246, 95], [30, 88]]) p.rect(x, y, 2, 2, '#f3f7a0').rect(x - 1, y, 1, 1, dusk).rect(x + 2, y + 1, 1, 1, dusk);
  return p;
};
