// Our own: a pond of giant water lilies at night, seen from the bank above it.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'Giant lily pads on a dark pond, with a frog on the best one and the moon lying in the water.';

const ink = '#0c1a19', deep = '#1b2e2b', water = '#223733', lit = '#29403c', sheen = '#35514a', leaf = ['#1d3329', '#2f4a3b', '#3f5b48', '#4f6b55', '#67866a', '#7d9a78', '#9bb08c', '#b9c4a3'], cream = '#f4efd2', shade = '#d6d3a6', blush = '#d99f8c', glow = '#ffe58a', frog = shades('#a3b957');

/** A pad like a tray: a turned-up rim, and veins that fork on their way out. `dim` 0 is near, 1 and 2 are farther off. */
function pad(p, cx, cy, rx, ry, dim = 0, slit = 0.6) {
  const c = dim === 0 ? leaf : dim === 1 ? [leaf[0], leaf[0], leaf[1], leaf[2], leaf[3], leaf[4], leaf[5], leaf[6]] : [deep, leaf[0], leaf[0], leaf[1], leaf[2], leaf[3], leaf[3], leaf[4]], up = dim === 0 ? 4 : dim === 1 ? 2 : 1;
  p.oval(cx + 2, cy + up + 3, rx + 1, ry, deep);
  const l = p.layer().oval(cx, cy + up, rx, ry, c[1]).oval(cx, cy, rx, ry, c[6]);
  // The far wall is seen from the inside, the near one from the outside.
  l.oval(cx, cy + 1, rx - 2, ry - 1.4, c[2]).oval(cx, cy + 1 + up * 0.5, rx - 3, ry - 2 - up * 0.25, (x, y) => ((x - cx) / rx + (y - cy) / ry < -0.35 ? c[5] : (x - cx) / rx + (y - cy) / ry > 0.75 ? c[3] : c[4]));
  const inner = l.layer().oval(cx, cy + 1 + up * 0.5, rx - 4, ry - 3 - up * 0.25, ink), n = dim === 0 ? 14 : dim === 1 ? 10 : 7, my = cy + 1 + up * 0.5, at = (a, k) => [cx + Math.cos(a) * rx * k, my + Math.sin(a) * ry * k], vein = l.layer();
  for (let i = 0; i < n; i++) { const a = slit + 0.22 + (i / n) * 2 * Math.PI; vein.line([at(a, 0.08), at(a, 0.62)], c[2]); if (dim < 2) vein.line([at(a, 0.6), at(a - 0.13, 0.94)], c[2]).line([at(a, 0.6), at(a + 0.13, 0.94)], c[2]); }
  l.put(vein, 0, 0, { only: (x, y) => inner.has(x, y) });
  // The slit where the stalk is.
  l.poly([at(slit, 0.05), at(slit - 0.07, 1.2), at(slit + 0.07, 1.2)], deep);
  if (dim === 0) { l.outline(ink); for (let a = 0.35; a < 2.9; a += 0.28) l.line([[cx + Math.cos(a) * rx, cy + Math.sin(a) * ry + 1], [cx + Math.cos(a) * rx * 0.985, cy + Math.sin(a) * ry + up - 1]], c[3]); }
  p.put(l);
}

/** An open flower on the water, `r` to the tip of a petal. */
function lily(p, cx, cy, r, edge = ink) {
  const petal = (a, long, wide, c, d) => part(p, (l) => { const x = cx + Math.cos(a) * long, y = cy - Math.sin(a) * long * 0.8, nx = -Math.sin(a) * wide, ny = -Math.cos(a) * wide * 0.8, mx = cx + Math.cos(a) * long * 0.55, my = cy - Math.sin(a) * long * 0.44; l.blob([[cx, cy + 1], [mx + nx, my + ny], [x, y], [mx - nx, my - ny]], (u, v) => ((u - cx) * Math.sin(a) + (v - cy) * Math.cos(a) * 1.25 > wide * 0.25 ? d : c)); }, edge);
  for (const a of [0.12, 3.02, 0.5, 2.64, 0.92, 2.22, 1.57]) petal(a, r, r * 0.23, cream, shade);
  for (const a of [0.3, 2.84, 0.75, 2.39, 1.25, 1.89]) petal(a, r * 0.76, r * 0.21, cream, shade);
  part(p, (l) => { for (let i = -3; i <= 3; i++) l.line([[cx, cy], [cx + i * r * 0.1, cy - r * 0.4 + Math.abs(i) * r * 0.04]], i % 2 ? glow : '#e2b553', 1); }, null);
  for (const a of [-0.3, 3.44, 0.05, 3.09]) petal(a, r * 0.8, r * 0.2, shade, blush);
  for (const a of [-0.9, 4.04, -1.57]) petal(a, r * 0.52, r * 0.24, cream, blush);
}

export default (w, h) => {
  const p = new Pic(w, h, bands([deep, water, lit, lit, water], (x, y) => y / h + 0.0009 * (130 - x), { soft: 0.6 }));
  // Rings on the water round where something came up, and long low waves.
  for (const r of [9, 16, 24]) p.ring(112, 80, r, r * 0.42, r > 20 ? sheen : '#466459');
  for (let i = 0; i < 46; i++) { const x = Math.floor(hash(i, 1, 3, 2) * w), y = Math.floor(6 + hash(i, 2, 3, 2) * 104), n = 5 + Math.floor((y / h) * 12); p.rect(x, y, n, 1, sheen).rect(x + 3, y + 2, n - 4, 1, sheen); }
  // The moon in the water, broken by small waves.
  const mx = 186, my = 40;
  for (let y = -17; y <= 24; y++) {
    const half = y <= 8 ? 21 * Math.sqrt(Math.max(0, 1 - (y / 17) ** 2)) : 12 - (y - 8) * 0.7, cut = y > 1 && y % 3 === 0, off = y > -4 ? Math.round(2 * Math.sin(y * 1.3)) : 0;
    if (half > 0 && !cut) p.rect(Math.round(mx - half + off), my + y, Math.round(half * 2), 1, y > 8 ? shade : (x) => (x > mx + half * 0.45 ? shade : cream));
  }
  for (const [x, y, r] of [[180, 34, 3], [192, 30, 2], [189, 42, 3]]) p.oval(x, y, r, r * 0.6, shade);
  // Pads, the far ones first.
  for (const [x, y, r] of [[12, 12, 15], [52, 7, 12], [92, 15, 17], [136, 7, 13], [170, 13, 11], [212, 8, 14], [248, 18, 17]]) pad(p, x, y, r, r * 0.36, 2, x % 3);
  lily(p, 120, 17, 7, deep); lily(p, 230, 15, 6, deep);
  for (const [x, y, r] of [[28, 36, 27], [84, 44, 25], [140, 38, 22], [236, 45, 27]]) pad(p, x, y, r, r * 0.4, 1, (x % 5) * 0.9);
  pad(p, 160, 74, 27, 11, 0, 2.6);
  pad(p, 48, 82, 45, 20, 0, 0.35);
  pad(p, 124, 106, 34, 15, 0, 3.6);
  pad(p, 228, 88, 42, 19, 0, 2.3);

  // Buds that stand out of the water on their stalks.
  for (const [x, y, foot, k] of [[104, 57, 82, 1], [195, 62, 80, 0.8], [6, 58, 74, 0.8]]) { part(p, (l) => l.curve([[x, y], [x + 1, (y + foot) / 2], [x + 1, foot]], leaf[5], 2), ink); part(p, (l) => l.blob([[x, y - 11 * k], [x + 5 * k, y - 3 * k], [x + 3 * k, y + 2], [x - 3 * k, y + 2], [x - 5 * k, y - 3 * k]], (u) => (u > x + 1 ? blush : cream)).poly([[x - 5 * k, y - 2], [x - 1, y - 1], [x + 5 * k, y - 4 * k], [x + 3 * k, y + 3], [x - 3 * k, y + 3]], leaf[4]), ink); }
  lily(p, 184, 101, 23);

  // The frog, who has the place to itself.
  p.oval(50, 87, 25, 5, leaf[2]);
  part(p, (l) => l.line([[62, 76], [70, 86]], frog[3], 4).line([[68, 87], [75, 87]], frog[3], 2).line([[69, 87], [73, 84]], frog[3], 1), ink);
  part(p, (l) => l.blob([[27, 84], [27, 72], [34, 62], [46, 55], [60, 54], [69, 60], [70, 67], [64, 77], [54, 86], [36, 88]], (x, y) => (y > 70 + (70 - x) * 0.45 && x > 44 ? cream : x + y * 1.4 < 122 ? frog[5] : y > 80 ? frog[3] : frog[4])), ink);
  part(p, (l) => l.oval(64, 53, 4, 4, frog[4]).oval(65, 53, 2, 2.4, '#e8a34a').rect(65, 52, 1, 4, ink), ink);
  part(p, (l) => l.oval(52, 53, 5, 5, frog[5]).oval(53, 53, 3, 3, '#f0b45c').rect(53, 51, 2, 5, ink).dot(52, 51, cream), ink);
  p.curve([[48, 64], [54, 67], [62, 67], [70, 63]], ink).dot(67, 59, ink);
  for (const [x, y] of [[36, 68], [41, 62], [32, 74], [43, 69]]) p.oval(x, y, 2, 1.2, frog[3]);
  part(p, (l) => l.blob([[22, 88], [22, 79], [30, 72], [41, 74], [46, 82], [42, 90], [28, 91]], (x, y) => (y > 87 ? frog[3] : x + y < 108 ? frog[5] : frog[4])).line([[38, 91], [50, 91]], frog[3], 2).line([[44, 91], [49, 88]], frog[3], 1), ink);
  part(p, (l) => l.line([[54, 76], [55, 90]], frog[4], 4).line([[54, 91], [62, 92]], frog[4], 2).line([[56, 91], [61, 88]], frog[4], 1).line([[55, 92], [57, 94]], frog[4], 1), ink);

  // Fireflies, each with its light on the water, and one that the frog is thinking about.
  for (const [x, y] of [[22, 52], [118, 62], [150, 54], [214, 60], [250, 66], [72, 28], [204, 27], [142, 88], [98, 95], [160, 24], [8, 98]]) p.dots([[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]], '#a9a45e').rect(x, y, 1, 1, glow).dot(x, y, glow);
  p.dots([[83, 59], [87, 59], [85, 57], [85, 61], [82, 59], [88, 59], [85, 56], [85, 62]], '#a9a45e').rect(84, 58, 3, 3, glow).dot(85, 59, cream);
  return p;
};
