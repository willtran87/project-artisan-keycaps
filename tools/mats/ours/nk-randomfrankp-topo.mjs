// Our own: a walker in a hut at night, with the contour lines on the table and on the hills outside.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { part, stars } from '../bits.mjs';

export const shows = 'A walker in a mountain hut at night, bent over a map whose hills are also outside the window.';

const ink = '#0f0c15', wood = '#7d6245', pale = '#a8875c', dark = ['#15121b', '#1c1a22', '#232128', '#302e35', '#3c3941', '#514b4f', '#6b6059', '#75594a'], warm = '#ffd98a', paper = shades('#b3aca0'), wool = shades('#7f4a45'), coat = shades('#54616b'), skin = ['#8a5b4c', '#b98166', '#dba986'], tin = shades('#7b7a80');

/** The lie of the land: how high it is at a spot on the map. */
const land = (u, v) => 7 * Math.exp(-(((u - 0.27) / 0.17) ** 2 + ((v - 0.45) / 0.34) ** 2)) + 8 * Math.exp(-(((u - 0.7) / 0.2) ** 2 + ((v - 0.62) / 0.42) ** 2)) + 4 * Math.exp(-(((u - 0.52) / 0.13) ** 2 + ((v - 0.05) / 0.3) ** 2)) + 1.6 * Math.sin(u * 9 + v * 4);

export default (w, h) => {
  const lamp = [128, 27], glow = (x, y) => 5.6 - Math.hypot((x - lamp[0]) * 0.8, y - lamp[1]) / 17;
  const lit = (list, up = 0) => (x, y) => { const t = Math.max(0, Math.min(list.length - 1.01, glow(x, y) + up)), k = Math.floor(t); return list[k + (t - k > 0.8 && (x + y) % 2 ? 1 : 0)]; };
  const p = new Pic(w, h, lit(dark));
  // Planks, with a nail at each end.
  for (let y = 10; y < 80; y += 11) { p.rect(0, y, w, 1, lit(dark, -1.3)); for (let i = 0; i < 5; i++) { const x = Math.floor(hash(i, y, 2, 1) * w); p.rect(x, y - 10, 1, 10, lit(dark, -1.3)).dot(x + 2, y - 5, ink).dot(x - 2, y - 5, ink); } }

  // The window: a moon, and hills with their lines on.
  const night = p.layer().rect(17, 11, 74, 55, bands(['#1b2131', '#232c3e', '#2f3b4e'], (x, y) => (y - 11) / 40, { soft: 0.6 }));
  stars(night, 170, [tin[5], '#e6e3d8', '#56616f'], 5, (x, y) => x > 18 && x < 90 && y > 12 && y < 36);
  night.oval(72, 22, 5, 5, '#e6e3d8').rect(74, 20, 2, 2, paper[4]).rect(70, 24, 2, 1, paper[4]).dot(70, 20, paper[4]);
  for (const [k, [y, c, line]] of [[34, '#3a4454', '#56616f'], [44, '#2f3b4e', '#56616f'], [55, '#1b2131', '#3d4350']].entries()) for (let x = 17; x < 91; x++) {
    const bump = (12 - k) * Math.exp(-(((x - [35, 66, 30][k]) / [13, 15, 20][k]) ** 2)) + 7 * Math.exp(-(((x - [84, 24, 88][k]) / 11) ** 2));
    for (let j = Math.round(y - bump); j < 66; j++) night.dot(x, j, c);
    for (let j = 0; j < 7; j++) { const yy = Math.round(y - bump * (1 - j * 0.16) + j * 4); if (yy < 66) night.dot(x, yy, line); }
  }
  part(p, (l) => l.rect(13, 7, 82, 63, dark[6]).rect(13, 7, 82, 1, dark[7]).rect(13, 69, 82, 1, dark[4]), ink);
  p.put(night, 0, 0, { only: (x, y) => x > 16 && x < 91 && y > 10 && y < 66 });
  p.rect(53, 11, 2, 55, dark[5]).rect(17, 37, 74, 2, dark[5]).rect(16, 10, 76, 1, ink).rect(16, 10, 1, 56, ink);
  // On the sill, a small plant.
  part(p, (l) => l.rect(9, 70, 90, 4, dark[7]).rect(9, 73, 90, 1, dark[5]), ink);

  // Pegs on the right: a rope, a coat and an axe for the snow.
  part(p, (l) => l.rect(222, 13, 36, 3, dark[5]), ink);
  part(p, (l) => { for (let i = 0; i < 4; i++) l.ring(231, 30 + i, 6 - (i % 2), 13, i % 2 ? pale : wood, 0, 1.6); l.rect(227, 34, 9, 3, pale); }, ink);
  part(p, (l) => l.rect(249, 16, 3, 46, wood).rect(249, 16, 1, 46, pale).poly([[240, 18], [250, 13], [259, 16], [259, 19], [249, 17], [241, 21]], tin[4]).rect(249, 60, 3, 5, tin[5]), ink);

  // The lamp on its hook.
  p.line([[128, 0], [128, 8]], ink);
  part(p, (l) => l.ring(128, 13, 7, 6, tin[3]).rect(122, 16, 13, 3, tin[4]).rect(124, 13, 9, 3, tin[5]).rect(123, 19, 11, 15, warm).rect(121, 34, 15, 4, tin[3]).rect(121, 34, 15, 1, tin[5]).blob([[128, 21], [131, 28], [128, 32], [125, 28]], '#fff6dc').rect(123, 19, 1, 15, pale).rect(133, 19, 1, 15, pale).rect(128, 19, 1, 2, pale), ink);

  // The walker: a hat, a tired face, and a chin in one hand.
  part(p, (l) => l.blob([[160, 84], [163, 66], [172, 57], [184, 54], [198, 56], [208, 64], [213, 84]], coat[3]).each((c, x, y) => (x < 176 - (y - 60) * 0.3 ? coat[4] : x > 201 ? coat[2] : c)), ink);
  p.line([[186, 58], [187, 80]], coat[1]).rect(183, 62, 1, 1, tin[6]).rect(183, 69, 1, 1, tin[6]);
  part(p, (l) => l.blob([[171, 34], [175, 28], [186, 27], [195, 31], [197, 42], [192, 51], [184, 55], [176, 51], [171, 43]], (x, y) => (x > 190 ? skin[0] : x > 184 && y > 38 ? skin[1] : skin[2])), ink);
  part(p, (l) => l.blob([[169, 34], [171, 23], [180, 17], [190, 18], [197, 25], [199, 35], [184, 33]], wool[4]).each((c, x) => (x > 190 ? wool[2] : x < 176 ? wool[5] : c)).poly([[168, 32], [184, 30], [200, 33], [200, 38], [184, 35], [168, 37]], paper[4]).oval(184, 15, 4, 3, paper[5]), ink);
  for (let x = 171; x < 199; x += 4) p.dots([[x, 33], [x, 34]], paper[2]);
  p.rect(174, 41, 4, 1, ink).rect(183, 41, 4, 1, ink).dots([[175, 42], [184, 42]], ink).line([[180, 41], [178, 45], [180, 46]], skin[0]).line([[176, 49], [181, 49]], skin[0]);

  // The table.
  p.rect(0, 79, w, 24, (x, y) => (y % 8 === 7 ? '#4b3a35' : lit(['#3a2f30', '#4b3a35', '#5d4840', '#75594a', '#75594a'], 0.8 - (y - 79) / 30)(x, y))).rect(0, 78, w, 1, ink).rect(0, 102, w, 13, dark[2]).rect(0, 102, w, 2, '#75594a').rect(0, 104, w, 1, ink);
  for (let x = 20; x < w; x += 54) p.rect(x, 105, 1, 10, ink);

  // The map: flat on the table, then over its edge.
  const left = (y) => (y < 102 ? 62 - (y - 81) * 0.8 : 45), right = (y) => (y < 102 ? 158 + (y - 81) * 0.8 : 175), v = (y) => (y < 102 ? ((y - 81) / 21) * 0.72 : 0.72 + (y - 102) / 40), foot = (x) => 111 + Math.round(1.6 * Math.sin(x / 9));
  const at = (x, y) => Math.floor(land((x - left(y)) / (right(y) - left(y)), v(y)) * 0.95);
  part(p, (l) => { for (let y = 81; y < 114; y++) for (let x = Math.round(left(y)); x <= right(y); x++) if (y <= foot(x)) { const fold = Math.floor(((x - left(y)) / (right(y) - left(y))) * 6) % 2; l.dot(x, y, y > 101 ? paper[fold ? 2 : 3] : paper[fold ? 4 : 5]); } }, ink);
  for (let y = 82; y < 113; y++) for (let x = Math.round(left(y)) + 2; x < right(y) - 1; x++) if (y < foot(x) && (at(x, y) !== at(x + 1, y) || at(x, y) !== at(x, y + 1))) p.dot(x, y, y > 101 ? dark[4] : at(x, y) > 4 ? wool[4] : dark[6]);
  p.curve([[70, 101], [84, 95], [101, 96], [116, 88], [133, 90]], '#b5433c').dots([[133, 89], [134, 88], [132, 88], [134, 90], [132, 91], [134, 91]], '#b5433c');

  // Elbow, hand at the chin, and the other hand on the map.
  part(p, (l) => l.line([[204, 74], [200, 84], [190, 90]], coat[2], [9, 9, 7]).line([[190, 89], [187, 76], [186, 60]], coat[4], [8, 7, 6]).blob([[181, 58], [183, 51], [189, 50], [191, 57], [188, 62], [183, 62]], skin[2]).line([[185, 52], [185, 57]], skin[1]), ink);
  part(p, (l) => l.line([[166, 72], [160, 84], [150, 90]], coat[4], [9, 8, 7]).blob([[150, 87], [145, 87], [139, 91], [144, 94], [151, 93]], skin[2]).line([[142, 91], [136, 91]], skin[2], 1), ink);

  // What else is on the table: a mug, a compass, a loaf and a flask.
  part(p, (l) => l.rect(217, 80, 12, 13, wool[4]).rect(217, 80, 3, 13, wool[5]).rect(226, 80, 3, 13, wool[2]).rect(217, 80, 12, 2, ink).ring(231, 86, 3, 4, wool[3], 0, 1.6), ink);
  for (const x of [220, 225]) p.curve([[x, 77], [x + 2, 73], [x - 1, 69], [x + 1, 64]], dark[6]);
  part(p, (l) => l.oval(84, 88, 7, 4, pale).oval(84, 87, 6, 3, '#e6e3d8').line([[80, 88], [84, 87]], ink).line([[84, 87], [88, 86]], '#b5433c'), ink);
  part(p, (l) => l.rect(12, 65, 12, 27, coat[4]).rect(12, 65, 3, 27, coat[5]).rect(21, 65, 3, 27, coat[2]).rect(14, 59, 8, 6, tin[4]).rect(14, 59, 2, 6, tin[6]).rect(12, 72, 12, 2, tin[5]), ink);
  part(p, (l) => l.blob([[238, 92], [239, 86], [247, 83], [256, 85], [262, 92], [256, 96], [243, 96]], pale).line([[244, 86], [247, 90]], warm).line([[249, 85], [252, 89]], warm).line([[254, 86], [257, 90]], warm), ink);
  return p;
};
