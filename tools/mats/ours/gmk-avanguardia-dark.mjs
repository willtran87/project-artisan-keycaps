// Our own: a merry town that somebody built from cones, drums and wedges, and people moved in.
import { Pic, bands, hash, mix, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A crooked little town of cones, drums and wedges at night, with a cable car and lit windows.';

const slate = ['#15171c', '#1e2027', '#2a2d35', '#383c47', '#4b505d', '#6b7180'], vio = shades('#574caa'), cri = shades('#b5175a'), white = '#f4f3f1', pale = '#d8d8dc', grey = '#a3a5b0', amber = '#f3c766', glow = '#fff0c4', ink = '#101116', skin = '#dba987';

export default (w, h) => {
  const p = new Pic(w, h, bands([slate[1], slate[2], slate[2], slate[3], slate[3]], (x, y) => y / 104, { soft: 0.6 }));
  // The night: a few stars, and a big low moon.
  for (let i = 0; i < 40; i++) { const x = Math.floor(hash(i, 1, 7, 7) * w), y = Math.floor(hash(i, 2, 7, 7) * 60); p.dot(x, y, i % 3 ? slate[5] : pale); if (i % 9 === 0) p.dots([[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]], slate[5]); }
  p.oval(212, 26, 20, 20, pale); for (const [x, y, r] of [[205, 20, 4], [219, 31, 5], [208, 35, 2.4], [222, 17, 2]]) p.oval(x, y, r, r, grey);

  // The quarter behind, only its outlines.
  for (const [pts, c] of [[[[40, 104], [40, 46], [54, 30], [54, 104]], 3], [[[84, 104], [84, 36], [94, 20], [104, 36], [104, 104]], 3], [[[112, 104], [112, 44], [136, 30], [136, 104]], 3], [[[166, 104], [166, 40], [178, 40], [178, 104]], 4], [[[198, 104], [198, 58], [208, 46], [218, 58], [218, 104]], 4], [[[60, 104], [72, 50], [84, 104]], 4], [[[122, 104], [128, 56], [142, 56], [142, 104]], 4]]) p.poly(pts, slate[c]);
  for (const [x, y] of [[46, 44], [46, 52], [90, 40], [97, 40], [90, 50], [118, 48], [170, 46], [170, 54], [203, 62], [211, 70], [132, 62]]) p.rect(x, y, 2, 3, mix(amber, slate[3], 0.35));

  // The hill the town stands on, with steps up the middle.
  p.poly([[0, 100], [90, 94], [170, 94], [260, 100], [260, 116], [0, 116]], slate[1]);

  const lit = (l, x, y, a, b) => l.rect(x - 1, y - 1, a + 2, b + 2, ink).rect(x, y, a, b, amber).rect(x, y, a, 1, glow);
  const eye = (l, x, y, r) => l.oval(x, y, r + 1, r + 1, ink).oval(x, y, r, r, amber).oval(x - r * 0.3, y - r * 0.3, r * 0.4, r * 0.4, glow).rect(x, y - r, 1, r * 2 + 1, ink).rect(x - r, y, r * 2 + 1, 1, ink);

  // 1. The violet tower under a hat too big for it.
  part(p, (l) => { l.rect(10, 42, 28, 64, (x) => (x < 14 ? vio[6] : x < 22 ? vio[5] : x < 31 ? vio[4] : vio[2])); for (let x = 10; x < 38; x += 4) l.rect(x, 76, 2, 3, white).rect(x + 2, 79, 2, 3, white).rect(x + 2, 76, 2, 3, ink).rect(x, 79, 2, 3, ink); eye(l, 23, 57, 6); lit(l, 15, 69, 4, 4); lit(l, 28, 69, 4, 4); l.rect(19, 89, 10, 17, ink).oval(24, 90, 4.6, 4.6, ink).rect(21, 90, 7, 16, cri[4]).oval(24, 90, 3, 3, cri[4]).rect(26, 98, 1, 2, amber); }, ink);
  part(p, (l) => l.poly([[23, 11], [44, 45], [2, 45]], (x, y) => { const t = (x - 23) / (y - 10); return t < -0.3 ? cri[5] : t < 0.16 ? cri[4] : cri[2]; }).oval(23, 10, 3, 3, white), ink);

  // 3. The hall under a striped half circle (drawn before the wedge, which leans on it).
  part(p, (l) => { l.rect(86, 78, 48, 28, (x) => (x < 92 ? cri[5] : x < 122 ? cri[3] : cri[2])); for (const x of [90, 124]) lit(l, x, 86, 5, 8); }, ink);
  part(p, (l) => { l.oval(110, 78, 26, 26, (x, y) => { const k = Math.floor((Math.atan2(78 - y, x - 110) / Math.PI) * 9); return k % 2 ? (k < 3 ? vio[2] : vio[4]) : k < 3 ? grey : white; }).each((c, x, y) => (y > 78 ? '#000000' : c)); for (let i = 0; i < l.px.length; i++) if (l.px[i] === '#000000') l.px[i] = null; }, ink);
  part(p, (l) => l.rect(103, 92, 14, 14, amber).oval(110, 92, 7, 7, amber).rect(110, 86, 1, 20, ink).oval(110, 90, 2, 2, glow), ink);
  p.rect(110, 42, 1, 10, pale); part(p, (l) => l.poly([[111, 41], [122, 44], [111, 48]], cri[4]), ink);

  // 2. The wedge. Its roof is the quickest way down.
  part(p, (l) => l.poly([[42, 105], [84, 105], [84, 38]], (x) => (x > 78 ? grey : pale)).line([[42, 104], [84, 37]], cri[4], 4), ink);
  part(p, (l) => { lit(l, 74, 62, 5, 6); lit(l, 74, 76, 5, 6); lit(l, 62, 80, 6, 6); lit(l, 62, 94, 6, 11); lit(l, 74, 92, 5, 6); });
  part(p, (l) => l.line([[60, 70], [55, 78], [50, 81]], vio[5], 3).line([[62, 60], [60, 70]], amber, 5).line([[62, 62], [68, 57]], amber, 2).line([[61, 62], [55, 58]], amber, 2).oval(63, 55, 3, 3, skin).rect(60, 51, 7, 2, slate[0]), ink);

  // 4. The tower that leans, and its clock, which does not.
  const lean = (y) => (104 - y) * 0.2;
  part(p, (l) => { for (let y = 22; y < 106; y++) for (let x = 0; x < 22; x++) { const k = Math.floor((y - 22) / 12) % 2; l.dot(138 + lean(y) + x, y, k ? (x < 5 ? white : x < 15 ? pale : grey) : x < 5 ? slate[5] : x < 15 ? slate[4] : slate[3]); } for (const [y, k] of [[50, 4], [74, 12], [98, 6]]) lit(l, Math.round(138 + lean(y)) + k, y - 2, 5, 7); }, ink);
  part(p, (l) => l.oval(164, 20, 14, 14, cri[4]).oval(164, 20, 11, 11, white), ink);
  for (let i = 0; i < 12; i++) p.rect(164 + 9 * Math.sin((i / 6) * Math.PI), 20 - 9 * Math.cos((i / 6) * Math.PI), i % 3 ? 1 : 2, i % 3 ? 1 : 2, ink);
  p.line([[164, 20], [164, 13]], ink).line([[164, 20], [170, 23]], cri[4]).rect(163, 19, 2, 2, ink);

  // 5. Three drums, stacked by someone in a hurry.
  const drum = (x, y, n, m, t) => part(p, (l) => l.rect(x, y, n, m, (u) => { const k = (u - x) / n; return k < 0.14 ? t[3] : k < 0.4 ? t[2] : k < 0.76 ? t[1] : t[0]; }).oval(x + n / 2 - 0.5, y, n / 2 - 0.5, 2.6, t[3]), ink);
  drum(178, 84, 38, 22, [vio[1], vio[3], vio[4], vio[6]]); drum(186, 66, 28, 18, [slate[5], grey, pale, white]); drum(180, 50, 24, 16, [cri[1], cri[3], cri[4], cri[6]]);
  part(p, (l) => l.poly([[192, 31], [208, 48], [176, 48]], (x) => (x < 188 ? vio[6] : x < 194 ? vio[4] : vio[2])), ink);
  part(p, (l) => { eye(l, 192, 58, 4); eye(l, 200, 75, 4); lit(l, 184, 91, 5, 7); lit(l, 206, 91, 5, 7); l.rect(193, 90, 8, 16, ink).rect(194, 91, 6, 15, white).rect(198, 98, 1, 2, ink); });

  // 6. The ball on stilts, with a ladder for the post.
  for (const [a, b] of [[226, 218], [234, 234], [242, 250]]) p.line([[a, 70], [b, 106]], ink, 3).line([[a, 70], [b, 106]], pale);
  p.line([[230, 74], [226, 106]], grey).line([[236, 74], [240, 106]], grey); for (let y = 78; y < 106; y += 4) p.rect(230 - Math.round((y - 74) / 8), y, 7 + Math.round((y - 74) / 4), 1, grey);
  part(p, (l) => l.oval(234, 58, 17, 17, (x, y) => { const d = Math.hypot(x - 228, y - 51); return y > 57 && y < 62 ? (x > 243 ? cri[2] : cri[4]) : d < 9 ? white : d < 18 ? pale : grey; }), ink);
  part(p, (l) => { eye(l, 227, 51, 4); eye(l, 241, 51, 4); l.rect(230, 64, 8, 11, ink).rect(231, 65, 6, 9, vio[4]).rect(235, 69, 1, 2, amber); });
  part(p, (l) => l.poly([[234, 28], [243, 42], [225, 42]], (x) => (x < 232 ? cri[5] : x < 237 ? cri[4] : cri[2])).oval(234, 27, 2, 2, white), ink);
  part(p, (l) => l.poly([[252, 105], [252, 44], [266, 26], [266, 105]], (x) => (x < 256 ? vio[5] : vio[3])), ink); part(p, (l) => { for (const y of [54, 68, 82]) lit(l, 256, y, 3, 6); });

  // The cable car. Mind the clock.
  const rope = (x) => (x < 150 ? 13 + 22 * Math.sin(((x - 23) / 127) * Math.PI) * 0.8 : 16 + 0.06 * (x - 150));
  p.line(Array.from({ length: 64 }, (_, i) => [24 + i * 2, rope(24 + i * 2)]), white);
  for (const [x, c, d] of [[70, cri, 0], [128, vio, 1]]) { const y = Math.round(rope(x)); p.rect(x, y, 1, 6, white).rect(x - 2, y - 1, 5, 2, grey); part(p, (l) => { if (d) l.oval(x, y + 11, 9, 6, (u) => (u < x - 4 ? c[6] : u < x + 4 ? c[4] : c[2])); else l.poly([[x - 9, y + 6], [x + 9, y + 6], [x + 6, y + 17], [x - 6, y + 17]], (u) => (u < x - 4 ? c[6] : u < x + 4 ? c[4] : c[2])); l.rect(x - 5, y + 8, 4, 4, amber).rect(x + 2, y + 8, 4, 4, amber).rect(x - 4, y + 9, 2, 3, ink); }, ink); }

  // The street, its lamps, and people on their way home.
  p.rect(0, 105, w, 10, slate[2]).rect(0, 105, w, 1, slate[5]); for (let x = -8; x < w; x += 16) p.line([[x + 6, 106], [x, 114]], slate[1]); p.line([[0, 110], [w, 110]], slate[1]);
  for (const x of [48, 134, 172, 246]) p.poly([[x - 7, 109], [x + 8, 109], [x + 11, 112], [x - 10, 112]], slate[4]).rect(x, 88, 1, 22, ink).poly([[x - 4, 90], [x, 84], [x + 1, 84], [x + 5, 90]], pale).rect(x - 2, 90, 5, 2, glow);
  const folk = (x, c, more) => part(p, (l) => { l.rect(x - 2, 108, 2, 4, white).rect(x + 1, 108, 2, 4, white).poly([[x, 95], [x + 1, 95], [x + 5, 109], [x - 4, 109]], (u) => (u > x + 1 ? c[2] : c[4])).oval(x, 93, 2.4, 2.4, skin); more(l); }, ink);
  folk(92, vio, (l) => l.poly([[91, 80], [101, 88], [82, 88]], cri[4]).rect(97, 88, 1, 10, white));
  folk(152, cri, (l) => l.rect(149, 89, 7, 2, slate[4]).rect(150, 87, 5, 2, slate[4]));
  part(p, (l) => l.rect(161, 106, 9, 4, white).rect(161, 109, 1, 3, white).rect(168, 109, 1, 3, white).rect(169, 102, 4, 4, white).rect(160, 103, 1, 3, white).rect(164, 106, 3, 2, slate[4]), ink); p.line([[156, 101], [168, 105]], pale);
  folk(222, vio, (l) => l.poly([[219, 92], [225, 92], [222, 85]], white));
  return p;
};
