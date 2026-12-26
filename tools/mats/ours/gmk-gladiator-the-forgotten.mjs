// Our own: under the arena, long after the last show. The cat has the place now.
import { Pic, bands, hash, shades, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A dark passage under an old arena, with a cat asleep on a shield, a trident, and a tree growing in the ring.';

const black = '#161515', coal = ['#0d0c0c', '#1e1b1a', '#28221f', '#342b26'], brown = shades('#694a34'), tan = shades('#8f6f51'), bone = shades('#e4d4ba'), ink = '#0b0909', dust = '#b89a76', moss = shades('#7d7a4e'), rust = shades('#9a5534');

const SANDAL = `
.rr.............
r..r............
rrrr............
r..r............
rrrrr...........
.r..rr..rr......
.r...rrr.rr.....
.rr..rr...rr.rr.
ssssssssssssssss
.dddddddddddddd.`;

export default (w, h) => {
  const p = new Pic(w, h, black);
  // A wall of big blocks, a little lighter towards the light.
  const cx = 134, near = (x, y) => Math.hypot((x - cx) * 0.8, y - 74);
  p.all((x, y) => { const row = Math.floor(y / 11), a = (x + row * 9 + (row % 2) * 8) % 23, joint = y % 11 === 0 || a === 0, d = near(x, y) + hash(Math.floor((x + row * 9 + (row % 2) * 8) / 23), row, 4, 2) * 24; return joint ? coal[0] : y % 11 === 1 || a === 1 ? (d < 78 ? '#43342b' : coal[3]) : d < 64 ? coal[3] : d < 104 ? coal[2] : coal[1]; });

  // The gateway: a round arch, and through it the sand and the empty seats.
  const r = 34, foot = 88, inside = (x, y) => y <= foot && (y > 46 ? Math.abs(x - cx) <= r : Math.hypot(x - cx, y - 46) <= r), v = new Pic(w, h, bands(['#c9a57c', '#dcbf98', bone[4], bone[5]], (x, y) => (y - 10) / 26, { soft: 0.6 }));
  // The far side of the ring: arches at the top, broken off on one side, then steps.
  const rim = (x) => (x < 118 ? 25 : x < 124 ? 28 : x < 131 ? 33 : x < 143 ? 39 : x < 149 ? 35 : 38);
  for (let x = 98; x < 172; x++) for (let y = rim(x); y < 66; y++) v.dot(x, y, y === rim(x) ? bone[6] : x > 140 ? '#c7ab84' : '#d3b991');
  for (let x = 101; x < 170; x += 9) if (rim(x + 5) < 30) v.rect(x, 29, 5, 9, tan[3]).rect(x + 1, 28, 3, 1, tan[3]).rect(x, 29, 1, 9, brown[3]);
  for (let y = 42, k = 0; y < 66; y += 3 + (k >> 2), k++) for (let x = 98; x < 172; x++) if (y > rim(x) + 1) { const bend = Math.round(((x - cx) / 36) ** 2 * -3); v.dot(x, y + bend, tan[4]); }
  for (const [x, a] of [[108, 1], [122, 0.4], [136, 0], [150, -0.5], [163, -1]]) v.line([[x, 42], [x - a * 5, 64]], dust);
  v.rect(98, 64, 74, 7, tan[3]).rect(98, 64, 74, 1, bone[4]); for (const x of [104, 129, 158]) v.rect(x, 66, 6, 5, brown[2]);
  v.rect(98, 71, 74, 20, bands([bone[4], bone[4], '#d3b991'], (x, y) => (y - 71) / 18, { soft: 0.6 }));
  for (const [x, y] of [[106, 76], [116, 80], [148, 77], [158, 82], [128, 75], [140, 84]]) v.dots([[x, y], [x + 1, y - 2], [x + 1, y - 1], [x + 2, y - 3], [x + 2, y], [x + 3, y - 1], [x + 4, y - 2], [x + 4, y]], moss[3]);
  // A small tree has taken the middle of the ring.
  v.line(smooth([[141, 76], [142, 69], [140, 64], [144, 58]]), brown[2], [3, 2, 1]); for (const [x, y, a] of [[140, 58, 6], [148, 56, 7], [144, 51, 6]]) v.oval(x, y, a, a * 0.65, moss[3]).oval(x - 1, y - 1, a * 0.6, a * 0.35, moss[5]); v.oval(145, 77, 10, 1, tan[4]);
  p.put(v, 0, 0, { only: inside });
  // The stones round it, each one its own shade, and the iron gate drawn up out of the way.
  const arch = (x, y) => { const d = y > 46 ? Math.abs(x - cx) : Math.hypot(x - cx, y - 46); return d > r && d <= r + 9 && y <= foot ? d : 0; };
  p.all((x, y) => { const d = arch(x, y); if (!d) return null; const k = y > 46 ? Math.floor((y - 46) / 8) + (x < cx ? 40 : 60) : Math.floor(((Math.atan2(y - 46, x - cx) + Math.PI) / Math.PI) * 15), e = y > 46 ? (y - 46) % 8 === 0 : Math.floor(((Math.atan2(y - 46, x - 1 - cx) + Math.PI) / Math.PI) * 15) !== k; return d <= r + 1 ? tan[5] : d > r + 8 || e ? ink : k % 3 === 0 ? brown[4] : k % 3 === 1 ? tan[3] : brown[3]; });
  for (let x = 104; x < 166; x += 8) { const y = 46 - Math.sqrt(Math.max(0, r * r - (x - cx) ** 2)); p.rect(x, y, 3, 27 - y, ink).rect(x, y, 1, 26 - y, brown[3]).poly([[x - 1, 27], [x + 4, 27], [x + 1.5, 32]], ink); }
  p.rect(107, 24, 55, 3, ink).rect(107, 24, 55, 1, brown[3]);

  // The floor of the passage, and the light lying on it.
  p.rect(0, 89, w, h, (x, y) => ((y - 89) % 9 === 0 ? coal[0] : coal[2])); for (let y = 89, k = 0; y < h; y += 9, k++) for (let x = (k % 2) * 14; x < w; x += 28) p.line([[cx + (x - cx) * (1 + k * 0.12), y], [cx + (x - cx) * (1.12 + k * 0.12), y + 9]], coal[0]);
  p.poly([[100, 89], [168, 89], [196, 116], [72, 116]], (x, y) => { const e = Math.abs(x - cx) / (34 + (y - 89) * 1.04); return e > 0.88 && (x + y) % 2 ? null : (y - 89) % 9 === 0 ? tan[3] : y < 100 ? bone[3] : dust; });
  for (let k = 0; k < 3; k++) for (const s of [-0.5, 0.1, 0.62]) { const y = 89 + k * 9, a = s + (k % 2) * 0.24; if (Math.abs(a) < 0.8) p.line([[cx + a * (34 + k * 9), y], [cx + a * (43 + k * 9), y + 9]], tan[3]); }

  // On the left wall: a trident, a net, and a shield with its paint nearly gone.
  part(p, (l) => l.rect(8, 20, 66, 3, brown[4]).rect(8, 20, 66, 1, tan[5]), ink);
  part(p, (l) => l.line([[60, 28], [60, 88]], tan[3], 3).line([[59, 28], [59, 88]], tan[5]).rect(51, 26, 19, 3, dust).line([[52, 27], [52, 8]], dust, 2).line([[60, 27], [60, 5]], dust, 2).line([[68, 27], [68, 8]], dust, 2).poly([[49, 11], [52, 4], [55, 11]], bone[4]).poly([[57, 8], [60, 1], [63, 8]], bone[4]).poly([[65, 11], [68, 4], [71, 11]], bone[4]), ink);
  const bag = [[8, 23], [27, 23], [31, 40], [27, 57], [19, 65], [11, 59], [5, 42]]; p.blob(bag, ink).blob(bag, (x, y) => ((x + y) % 6 === 0 || (x - y + 240) % 6 === 0 ? dust : null)).line(smooth(bag, true), tan[4]);
  for (const [x, y] of [[6, 50], [11, 60], [18, 65], [25, 58], [29, 46]]) part(p, (l) => l.rect(x, y, 2, 3, bone[3]), ink);
  // A winner's wreath on a nail, losing its leaves.
  p.line([[43, 23], [43, 31]], dust); const leaf = (x, y, a, c) => part(p, (l) => l.oval(x, y, 3, 1.2, c, a), ink);
  for (let i = 0; i < 14; i++) if (i !== 5 && i !== 9) { const a = -Math.PI / 2 + 0.3 + (i / 14) * 2 * Math.PI; leaf(43 + 8 * Math.cos(a), 40 + 8 * Math.sin(a), a + (i % 2 ? 1.1 : 2), i % 3 ? moss[4] : moss[5]); }
  leaf(47, 84, 0.2, moss[4]); leaf(56, 100, -0.3, moss[4]); leaf(24, 109, 0.4, moss[5]);

  // The bench, a sandal left behind, and a sword made of wood.
  part(p, (l) => l.rect(6, 86, 46, 4, tan[3]).rect(6, 86, 46, 1, tan[5]).rect(10, 90, 4, 14, brown[3]).rect(43, 90, 4, 14, brown[3]), ink);
  part(p, (l) => l.stamp(9, 76, SANDAL, { r: rust[5], s: dust, d: tan[3] }), ink);
  part(p, (l) => l.poly([[31, 85], [32, 60], [35, 55], [38, 60], [39, 85]], tan[4]).rect(28, 83, 14, 3, brown[4]).rect(33, 62, 1, 21, bone[4]), ink);

  // The big shield on the floor, and the cat, round as a loaf in it.
  p.oval(222, 105, 42, 6, coal[0]);
  const shield = part(p, (l) => l.oval(220, 95, 38, 13, tan[4]), ink);
  shield.each((c, x, y) => { if (c === ink) return c; const d = Math.hypot((x - 220) / 38, (y - 95) / 13); return d > 0.9 ? (x < 215 ? bone[4] : tan[3]) : d > 0.8 ? ink : d > 0.62 ? (x < 200 ? rust[4] : rust[3]) : d > 0.56 ? tan[2] : x < 214 ? tan[4] : tan[3]; }); p.put(shield);
  for (let i = 0; i < 18; i++) { const a = (i / 18) * 2 * Math.PI; p.dot(220 + 35.5 * Math.cos(a), 95 + 12 * Math.sin(a), ink); }
  p.line([[228, 100], [235, 104], [240, 102]], ink).line([[190, 90], [196, 92]], ink);
  const cat = part(p, (l) => l.blob([[200, 91], [203, 80], [214, 74], [228, 74], [238, 81], [240, 91], [232, 97], [208, 97]], bone[4]), ink);
  cat.each((c, x, y) => (c === ink ? c : y > 91 + 2 * Math.sin(x / 5) || x > 235 ? bone[3] : c)); p.put(cat);
  for (const x of [213, 219, 225, 231]) p.poly([[x, 74], [x + 3, 74], [x + 3 + (x - 220) * 0.12, 83], [x + 1.5 + (x - 220) * 0.12, 83]], rust[4]);
  part(p, (l) => l.line(smooth([[238, 87], [241, 95], [230, 98], [216, 97]]), rust[4], [5, 5, 4]), ink); p.rect(216, 95, 4, 4, bone[5]);
  part(p, (l) => l.blob([[196, 92], [196, 85], [202, 81], [209, 82], [213, 87], [211, 94], [204, 97]], bone[5]).poly([[196, 86], [195, 77], [202, 82]], rust[4]).poly([[206, 82], [212, 77], [213, 87]], rust[4]), ink);
  p.poly([[201, 81], [207, 81], [204, 87]], rust[4]).curve([[198, 88], [200, 90], [202, 89]], ink).curve([[206, 89], [208, 90], [210, 88]], ink).rect(203, 91, 2, 1, rust[2]).line([[204, 92], [204, 93]], ink);
  // Things for shows that nobody came to: a chain, a wheel, a jar with a fern.
  part(p, (l) => l.ring(238, 48, 17, 17, tan[3], 0, 4).ring(238, 48, 4, 4, tan[4], 0, 3), ink); for (let i = 0; i < 8; i++) { const a = (i / 8) * 2 * Math.PI + 0.2; part(p, (l) => l.line([[238 + 6 * Math.cos(a), 48 + 6 * Math.sin(a)], [238 + 14 * Math.cos(a), 48 + 14 * Math.sin(a)]], brown[4], 2)); } p.ring(238, 48, 18, 18, tan[5], 0, 1);
  part(p, (l) => l.rect(206, 46, 8, 3, brown[4]).poly([[208, 49], [212, 49], [211, 58], [209, 58]], brown[3]), ink);
  p.poly([[210, 46], [207, 41], [210, 34], [213, 41]], coal[3]);
  part(p, (l) => l.blob([[178, 104], [175, 94], [179, 86], [187, 86], [191, 94], [188, 104]], rust[3]).rect(179, 83, 8, 3, rust[4]).rect(177, 93, 2, 6, rust[5]), ink);
  for (const [x, y] of [[172, 74], [176, 68], [183, 65], [190, 69], [194, 76]]) p.curve([[183, 83], [(183 + x) / 2, y], [x, y + 2]], moss[4]);

  // Dust, turning in the light.
  for (let i = 0; i < 44; i++) { const y = 34 + hash(i, 1, 5, 5) * 66, x = cx + (hash(i, 2, 5, 5) - 0.5) * 80; if (y > 60 || i % 3) p.dot(x, y, inside(x, y) ? '#fffaf0' : bone[4]); }
  return p;
};
