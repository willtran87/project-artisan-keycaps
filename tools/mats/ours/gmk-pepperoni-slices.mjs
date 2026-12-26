// Our own: a pizza oven on a terrace at dusk, a volcano that smokes along, and the first slice going up.
import { Pic, bands, hash, mix, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A slice of pepperoni pizza pulling long strings of cheese, beside a brick oven and a smoking volcano.';

const { floor, round, sin, cos, PI, hypot } = Math;
const red = shades('#bd2717'), cream = shades('#f4ecdb'), rose = shades('#cc4e47'), ink = '#3a0c10', crust = shades('#d9924a'), cheese = shades('#f3cb74'), brick = shades('#a8553d'), fire = '#f6a13a', glow = '#ffdf8a', white = '#fffaf0', leaf = shades('#5f8a45'), skin = shades('#e0a27c'), dusk = ['#6f1a24', '#96241f', red[4], '#cb4334', rose[5], '#efa383', '#f7cda0'];

/** A round of pepperoni seen at a slant, with fat shining on it. */
const pep = (l, x, y, r, k = 0.42) => { l.oval(x, y + 0.6, r, r * k + 0.5, red[1]).oval(x, y, r - 0.4, r * k, red[3]).oval(x - r * 0.2, y - 0.4, r * 0.6, r * k * 0.5, rose[4]); l.dot(x - r * 0.4, y - r * k * 0.4, rose[6]).dot(x + r * 0.4, y, red[2]); };

export default (w, h) => {
  const p = new Pic(w, h, bands(dusk, (x, y) => y / 74, { soft: 0.6 }));
  // The volcano, with a plume, over the bay.
  for (const [x, y, r] of [[170, 19, 4], [176, 14, 5], [181, 9, 6], [190, 6, 7], [202, 4, 8], [217, 2, 9], [234, 0, 10]]) p.oval(x, y, r, r * 0.7, dusk[5]).oval(x - 1, y - 1.5, r * 0.8, r * 0.45, dusk[6]);
  p.poly([[70, 72], [112, 60], [138, 44], [156, 26], [164, 21], [168, 23], [173, 20], [180, 24], [196, 44], [220, 59], [262, 70], [262, 76], [70, 76]], (x, y) => (x + (y - 20) * 0.5 < 172 + 3 * sin(y / 3) ? dusk[1] : '#5a1420'));
  p.poly([[161, 22], [178, 22], [176, 26], [170, 27], [164, 26]], fire).rect(165, 22, 9, 2, glow).line([[166, 26], [163, 32], [165, 38], [161, 44]], fire, 2).line([[173, 26], [176, 32], [175, 37]], fire, 2);
  // The far shore with its lights, and the water.
  p.rect(0, 70, w, 9, dusk[1]).rect(0, 74, w, 20, bands([dusk[4], rose[4], rose[3]], (x, y) => (y - 74) / 14, { soft: 0.6 }));
  for (let i = 0; i < 46; i++) { const x = 96 + floor(hash(i, 1, 3, 3) * 162), y = 66 + floor(hash(i, 2, 3, 3) * 7); p.dot(x, y, glow); if (i % 2) p.line([[x - 1, 76 + (i % 7)], [x + 3, 76 + (i % 7)]], i % 4 === 1 ? dusk[6] : dusk[5]); }
  // The terrace: a rail and tiles.
  p.rect(0, 92, w, 30, bands([brick[4], brick[3]], (x, y) => (y - 92) / 24, { soft: 0.6 }));
  for (let y = 92, k = 0; y < h; y += 5 + k++) p.rect(0, y, w, 1, brick[2]);
  for (let x = -120; x < 380; x += 20) p.line([[130 + (x - 130) * 0.72, 92], [x, 114]], brick[2]);
  for (let x = 94; x < w; x += 9) part(p, (l) => l.rect(x, 76, 3, 14, cream[4]).oval(x + 1, 83, 2, 4, cream[5]), ink);
  part(p, (l) => l.rect(84, 73, 180, 4, cream[5]).rect(84, 76, 180, 1, cream[3]).rect(84, 90, 180, 3, cream[4]), ink);

  // The oven: chimney, dome, arch of brick, fire inside.
  for (const [x, y, r] of [[22, 5, 5], [30, 1, 6]]) p.oval(x, y, r, r * 0.7, dusk[3]);
  part(p, (l) => l.rect(13, 12, 12, 20, brick[4]).rect(21, 12, 4, 20, brick[2]).rect(11, 9, 16, 4, brick[5]).rect(13, 19, 12, 1, brick[2]).rect(13, 25, 12, 1, brick[2]), ink);
  part(p, (l) => l.blob([[-8, 82], [-6, 50], [10, 28], [36, 21], [62, 26], [82, 44], [90, 66], [91, 82]], (x, y) => { const d = hypot((x - 30) / 66, (y - 44) / 60); return d < 0.42 ? cream[6] : d < 0.76 ? cream[5] : d < 0.92 ? cream[4] : cream[3]; }), ink);
  part(p, (l) => { for (let i = 0; i < 13; i++) { const a = PI + (i / 13) * PI, b = PI + ((i + 0.86) / 13) * PI; l.poly([[43 + 32 * cos(a), 78 + 34 * sin(a)], [43 + 32 * cos(b), 78 + 34 * sin(b)], [43 + 25 * cos(b), 78 + 27 * sin(b)], [43 + 25 * cos(a), 78 + 27 * sin(a)]], i % 2 ? brick[4] : brick[5]); } }, ink);
  p.oval(43, 78, 24, 26, (x, y) => (y > 78 ? null : hypot((x - 40) / 24, (y - 80) / 26) < 0.62 ? red[3] : hypot((x - 40) / 24, (y - 80) / 26) < 0.84 ? red[1] : ink));
  for (const [x, n, r] of [[26, 16, 4], [32, 23, 5], [40, 18, 5], [49, 22, 5], [57, 14, 4]]) p.blob([[x - r, 78], [x - r * 0.8, 78 - n * 0.5], [x + r * 0.3, 78 - n], [x + r, 78 - n * 0.45], [x + r, 78]], fire).blob([[x - r * 0.5, 78], [x - r * 0.3, 78 - n * 0.35], [x + r * 0.2, 78 - n * 0.6], [x + r * 0.6, 78]], glow);
  part(p, (l) => { l.oval(45, 75, 17, 4, crust[4]).oval(45, 74.4, 14, 2.6, cheese[4]); for (const x of [36, 44, 53]) l.oval(x, 74.5, 2.4, 1, red[3]); }, ink);
  part(p, (l) => { l.rect(-2, 79, 96, 6, brick[5]).rect(-2, 84, 96, 1, brick[2]); for (let x = 5; x < 94; x += 11) l.rect(x, 79, 1, 5, brick[3]); }, ink);
  part(p, (l) => l.rect(0, 86, 90, 30, cream[4]).rect(78, 86, 12, 30, cream[3]).rect(18, 91, 52, 30, ink), ink);
  for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) { const x = 23 + i * 9 - (j % 2) * 4, y = 111 - j * 6; if (x > 18 && x < 68) p.oval(x, y, 3.4, 2.6, crust[2]).oval(x, y, 2.4, 1.6, crust[4]).dot(x, y, crust[2]); }

  // A cat on the rail, who can smell it.
  part(p, (l) => l.curve([[101, 72], [96, 78], [97, 86], [101, 88]], '#4a1a22', 3).blob([[101, 73], [100, 62], [105, 54], [111, 53], [114, 60], [115, 73]], '#4a1a22').poly([[107, 49], [107, 41], [111, 45], [116, 44], [120, 41], [120, 50]], '#4a1a22').oval(114, 50, 7, 5.6, '#4a1a22'), ink);
  p.rect(113, 49, 2, 2, glow).rect(118, 49, 2, 2, glow).dot(117, 52, rose[5]).line([[103, 62], [102, 71]], rose[3]);

  // Somebody at the table, very pleased.
  part(p, (l) => l.blob([[213, 90], [212, 70], [218, 62], [230, 59], [243, 62], [250, 72], [252, 90]], leaf[3]).line([[226, 60], [231, 66], [236, 60]], leaf[5], 2), ink);
  part(p, (l) => l.rect(226, 53, 9, 8, skin[3]).blob([[219, 40], [221, 31], [230, 27], [240, 31], [243, 42], [242, 56], [236, 58], [234, 50]], '#4a1a22').oval(228.5, 45, 9, 9.5, skin[4]).poly([[219, 41], [220, 34], [229, 31], [238, 35], [238, 42], [232, 37], [226, 39]], '#4a1a22').oval(238, 46, 1.6, 2.4, skin[3]).line([[225, 30], [231, 29], [236, 32]], rose[2]), ink);
  p.line([[221, 45], [222, 44], [223, 44], [224, 45]], ink).line([[229, 45], [230, 44], [231, 44], [232, 45]], ink).rect(220, 48, 3, 1, rose[5]).rect(231, 48, 3, 1, rose[5]).rect(224, 50, 5, 1, ink).rect(224, 51, 5, 1, white).rect(225, 52, 3, 1, red[3]);

  // The table and its cloth.
  const cloth = (x, y) => { const d = y < 104 ? (y - 76) / 28 : 1, u = floor((x - 176) / (10 + 6 * d) + 40), v = y < 104 ? floor(Math.sqrt(d) * 5) : 5 + floor((y - 104) / 7); return (u + v) % 2 ? (y < 104 ? white : cream[4]) : y < 104 ? rose[4] : red[3]; };
  part(p, (l) => l.poly([[124, 80], [262, 80], [262, 104], [106, 104]], cloth).rect(106, 104, 156, 14, cloth).rect(106, 104, 156, 1, cream[3]), ink);

  // The pizza: board, crust, sauce, cheese, pepperoni, basil. One piece is gone.
  p.oval(176, 97, 60, 13, red[1], 0);
  part(p, (l) => l.oval(174, 94, 58, 14, crust[1]).oval(174, 92, 58, 14, crust[3]).line([[122, 98], [226, 98]], crust[2]), ink);
  const gone = (x, y) => { const a = Math.atan2((y - 89) * 3.6, x - 174); return a < -1.0 && a > -1.75 && hypot((x - 174) / 50, (y - 89) / 13) < 1.1; };
  part(p, (l) => { l.oval(174, 91, 50, 13, crust[2]).oval(174, 89, 50, 13, crust[4]).ring(174, 88.6, 48, 11.6, crust[5]).oval(174, 89, 44, 10, red[3]).oval(174, 89, 42.5, 9, cheese[4]); for (const [x, y, a] of [[150, 86, 9], [190, 92, 12], [162, 94, 9], [206, 88, 7]]) l.oval(x, y, a, 1.6, cheese[5]); for (const [x, y] of [[140, 88], [155, 84], [152, 93], [171, 95], [189, 94], [204, 91], [193, 86], [174, 89]]) pep(l, x, y, 6); for (const [x, y] of [[163, 90], [182, 91], [145, 92], [205, 86], [198, 96]]) l.oval(x, y, 2.6, 1, leaf[3], 0.4).dot(x - 1, y - 1, leaf[5]); for (const [x, y] of [[128, 86], [132, 95], [160, 101], [190, 101], [214, 94], [220, 88]]) l.oval(x, y, 3, 1, crust[2]); l.each((c, x, y) => (gone(x, y) ? crust[3] : c)); }, ink);

  // The slice, with the cheese still holding on.
  for (const [a, b, c, d, m, n] of [[163, 66, 168, 84, 1, 3], [170, 68, 174, 85, 0, 2], [177, 69, 178, 84, -1, 3], [186, 70, 184, 82, -2, 1]]) { const s = [[a, b], [(a + c) / 2 + m, (b + d) / 2 - 2], [c, d]]; p.curve(s, ink, n + 2).curve(s, cheese[4], n); if (n > 1) p.curve(s.map(([x, y]) => [x - 1, y]), cheese[6]); }
  part(p, (l) => {
    l.blob([[204, 41], [210, 44], [213, 58], [211, 72], [206, 75], [203, 68], [204, 56], [201, 46]], crust[4]).curve([[205, 44], [208, 55], [207, 70]], crust[6]).oval(210, 62, 1.6, 4, crust[2]);
    l.poly([[203, 43], [205, 57], [204, 73], [188, 71], [172, 69], [161, 67], [156, 62], [166, 57], [184, 50]], cheese[4]).poly([[204, 73], [188, 71], [172, 69], [161, 67], [156, 62], [156, 65], [161, 70], [172, 72], [188, 74], [204, 76]], crust[2]).line([[201, 45], [184, 52], [166, 59], [158, 62]], cheese[6]).line([[202, 45], [204, 57], [203, 72]], red[3]);
    for (const [x, y, r] of [[193, 55, 6], [194, 67, 4.5], [178, 61, 5.4]]) l.oval(x, y + 0.6, r, r * 0.8, red[1]).oval(x, y, r - 0.6, r * 0.7, red[3]).oval(x - 1, y - 1, r * 0.55, r * 0.35, rose[4]).dot(x - 2, y - 2, rose[6]);
    l.oval(168, 63, 2.6, 1.6, leaf[3], 0.4).dot(167, 62, leaf[5]).oval(185, 67, 2.4, 1.2, leaf[3]);
  }, ink);
  part(p, (l) => l.line([[245, 70], [235, 80], [219, 68]], leaf[4], [9, 9, 6]).line([[242, 70], [234, 77], [220, 66]], leaf[5], 2), ink);
  part(p, (l) => l.oval(213, 62, 5, 5, skin[4]).rect(204, 57, 8, 3, skin[4]).rect(204, 61, 8, 3, skin[4]).rect(205, 65, 7, 2, skin[4]), ink); p.rect(204, 60, 6, 1, skin[2]).rect(204, 64, 6, 1, skin[2]);

  // Basil in a pot, and a bottle of oil.
  part(p, (l) => l.poly([[113, 86], [125, 86], [123, 98], [115, 98]], brick[4]).rect(112, 85, 14, 3, brick[5]).rect(121, 88, 3, 10, brick[2]), ink);
  for (const [x, y, t] of [[113, 79, 0.6], [126, 79, -0.6], [115, 72, 1], [124, 71, -1], [119, 76, 1.57], [120, 83, 0]]) { part(p, (l) => l.oval(x, y, 4.4, 3.4, leaf[4], t).oval(x - 1, y - 1, 2, 1.2, leaf[5], t), ink); p.line([[x - 1 * cos(t), y - 1 * sin(t)], [x + 3 * cos(t), y + 3 * sin(t)]], leaf[2]); }
  part(p, (l) => l.rect(243, 74, 4, 8, leaf[2]).rect(244, 71, 2, 3, crust[4]).blob([[240, 100], [240, 86], [243, 81], [247, 81], [250, 86], [250, 100]], leaf[2]).rect(241, 88, 8, 11, cheese[3]).rect(241, 88, 2, 11, cheese[5]), ink);
  return p;
};
