// Our own: behind the stage, with the crown still on its stand.
import { Pic, bands, shades, smooth } from '../kit.mjs';
import { part, round_ } from '../bits.mjs';

export const shows = 'An opera dressing room with a jewelled crown, a helmet with long plumes and a way out to the stage.';

const red = ['#2b0b12', '#4a0c16', '#6d1019', '#94181a', '#c4123a', '#e2465a'], gold = shades('#d9a94c'), sky = ['#4e7f96', '#86b2c4', '#b6d2dd', '#e3f0f2'], black = '#171114', ink = '#14090d', cream = '#f7e7d2', pink = '#f0a8a6', wood = ['#3d1a16', '#5e2a1d', '#854229'];

/** A pompom on a wire. */
const pom = (p, x, y, r, c) => part(p, (l) => l.oval(x, y, r, r, c[1]).oval(x - r * 0.3, y - r * 0.3, r * 0.5, r * 0.5, c[2]).each((v, a, b) => ((a - x) + (b - y) > r * 0.9 ? c[0] : v)), ink);
const POM = { red: [red[3], red[4], pink], sky: [sky[1], sky[2], '#ffffff'], gold: [gold[3], gold[4], gold[6]] };

/** A painted face for the wall. It belongs to nobody. */
function mask(p, x, y, base, mark, brow) {
  part(p, (l) => l.blob([[x - 8, y - 6], [x, y - 11], [x + 8, y - 6], [x + 8, y + 3], [x + 4, y + 10], [x - 4, y + 10], [x - 8, y + 3]], base), ink);
  for (const s of [-1, 1]) p.poly([[x + s * 2, y - 1], [x + s * 7, y - 5], [x + s * 7, y + 1], [x + s * 4, y + 3]], brow).rect(x + s * 4 - (s > 0 ? 1 : 1), y - 1, 3, 1, '#ffffff').dot(x + s * 4, y - 1, ink).line([[x + s * 2, y - 5], [x + s * 6, y - 9]], brow, 2);
  p.poly([[x - 2, y - 10], [x + 2, y - 10], [x, y - 3]], mark).rect(x - 1, y + 1, 3, 3, mark).rect(x - 2, y + 6, 5, 1, red[3]).line([[x - 6, y + 4], [x - 3, y + 7]], mark).line([[x + 6, y + 4], [x + 3, y + 7]], mark);
}

export default (w, h) => {
  const p = new Pic(w, h, bands([red[1], red[2], red[2], red[1]], (x, y) => y / 92, { soft: 0.6 }));
  // Panels of the wall, with a lattice along the top.
  for (const x of [2, 90, 152]) p.rect(x, 0, 1, 90, red[0]).rect(x + 1, 0, 1, 90, red[3]);
  p.rect(0, 0, 204, 9, red[0]); for (let x = 0; x < 204; x += 12) p.rect(x, 1, 10, 7, red[2]).rect(x + 2, 3, 6, 3, red[0]).rect(x + 4, 1, 2, 7, red[2]); p.rect(0, 9, 204, 1, gold[3]);

  // The way out: a curtain drawn aside, and the stage in its own light.
  p.rect(204, 0, 56, 92, bands(['#f6d58a', gold[5], gold[4], '#e08f43'], (x, y) => y / 74, { soft: 0.6 }));
  p.oval(236, 34, 17, 17, '#fbe9b8').ring(236, 34, 20, 20, '#fbe9b8');
  p.blob([[204, 72], [212, 58], [220, 64], [230, 50], [242, 60], [250, 54], [264, 66], [264, 80], [204, 80]], '#d0743c').blob([[204, 76], [220, 68], [236, 72], [250, 66], [264, 74], [264, 80], [204, 80]], '#b4532f');
  p.rect(204, 76, 56, 16, bands([wood[2], wood[1]], (x, y) => (y - 76) / 16, { soft: 0.6 })).rect(204, 76, 56, 1, gold[5]);
  for (const x of [214, 228, 244]) p.line([[x, 77], [x - 6, 92]], wood[0]);
  for (const x of [226, 251]) { p.line([[x, 0], [x, 7]], ink); part(p, (l) => l.oval(x, 14, 7, 6, red[4]).oval(x - 2, 13, 2, 5, red[5]).rect(x - 3, 7, 7, 2, gold[4]).rect(x - 3, 20, 7, 2, gold[4]).rect(x, 22, 1, 6, gold[5]).rect(x - 1, 24, 3, 4, red[4]), ink); }
  // The fiddler is out there already, tuning.
  part(p, (l) => l.rect(238, 76, 9, 2, wood[1]).rect(239, 78, 1, 7, wood[1]).rect(245, 78, 1, 7, wood[1]).blob([[237, 77], [237, 64], [242, 60], [247, 64], [248, 77]], sky[0]).line([[240, 75], [232, 76], [231, 84]], black, 3).oval(241, 56, 3, 3.4, cream).rect(238, 52, 7, 3, black).line([[239, 67], [233, 68]], sky[0], 3).line([[245, 66], [240, 71], [234, 73]], sky[1], 3), ink);
  part(p, (l) => l.rect(231, 53, 1, 20, wood[2]).rect(229, 72, 5, 5, gold[3]).rect(229, 55, 2, 1, wood[2]).rect(229, 58, 2, 1, wood[2]), ink); p.line([[226, 72], [243, 69]], cream).dots([[239, 56], [242, 56]], ink).rect(240, 58, 2, 1, red[3]);
  part(p, (l) => l.blob([[190, -4], [214, -4], [217, 12], [213, 34], [201, 52], [204, 74], [202, 96], [190, 96]], red[4]).each((c, x, y) => { const f = (x + Math.round(5 * Math.sin(y / 20))) % 8; return f < 2 ? red[3] : f === 4 ? red[5] : c; }).rect(190, 50, 16, 4, gold[4]).rect(190, 50, 16, 1, gold[6]).rect(203, 54, 2, 9, gold[4]), ink);

  // A painted face and an open fan on the wall.
  mask(p, 108, 25, cream, red[4], black);

  // The mirror, with its lamps, and a corner of the other side of the room in it.
  part(p, (l) => l.rect(120, 14, 44, 72, wood[2]).rect(120, 14, 44, 2, gold[4]).rect(120, 14, 2, 72, gold[3]), ink);
  p.rect(126, 20, 32, 62, bands([red[3], '#a83f3a', '#a83f3a', red[3]], (x, y) => y / 90, { soft: 0.5 })).rect(125, 20, 1, 62, ink).rect(126, 19, 32, 1, ink);
  p.rect(130, 40, 24, 2, gold[4]); part(p, (l) => l.poly([[134, 44], [150, 44], [158, 52], [154, 62], [150, 58], [152, 82], [132, 82], [134, 58], [130, 62], [127, 52]], sky[2]).poly([[134, 74], [150, 74], [151, 82], [133, 82]], sky[1]).poly([[138, 44], [146, 44], [142, 54]], gold[4]).rect(134, 62, 17, 3, red[4]).rect(141, 54, 2, 28, sky[1]), ink); p.line([[142, 40], [142, 44]], gold[4]);
  p.poly([[126, 20], [138, 20], [126, 44]], (x, y) => ((x + y) % 2 ? pink : null)).line([[144, 20], [127, 53]], pink);
  for (const y of [18, 32, 46, 60, 74]) for (const x of [123, 161]) p.oval(x, y, 2, 2, '#fff3c9').dot(x, y, gold[5]);
  for (const x of [133, 142, 151]) p.oval(x, 17, 2, 1.4, '#fff3c9');

  // The table.
  p.rect(0, 88, w, h, bands([red[3], red[2], red[1]], (x, y) => (y - 88) / 26, { soft: 0.5 }));
  part(p, (l) => l.rect(-2, 86, 206, 6, wood[2]).rect(-2, 86, 206, 1, gold[3]).rect(-2, 92, 206, 30, red[3]), ink);
  for (let x = 0; x < 196; x += 14) p.poly([[x, 93], [x + 14, 93], [x + 7, 101]], gold[4]).poly([[x + 3, 93], [x + 11, 93], [x + 7, 98]], red[4]).rect(x + 7, 101, 1, 5, gold[5]).rect(x + 6, 104, 3, 4, sky[2]);
  p.rect(0, 109, 203, 1, gold[3]);

  // The crown. Blue feather flowers, pearls, and a phoenix in the middle of it.
  const cx = 48, cy = 58;
  part(p, (l) => l.rect(cx - 4, 74, 9, 8, wood[1]).rect(cx - 12, 81, 25, 5, wood[2]).rect(cx - 12, 81, 25, 1, gold[4]).blob([[cx - 13, 62], [cx + 13, 62], [cx + 11, 74], [cx + 5, 79], [cx - 5, 79], [cx - 11, 74]], cream).poly([[cx + 5, 62], [cx + 13, 62], [cx + 11, 74], [cx + 5, 79]], '#dfc3ae'), ink);
  for (const s of [-1, 1]) { // The strings of pearls at the sides.
    for (const [k, n] of [[21, 26], [26, 30], [31, 25]]) { for (let y = 60; y < 60 + n - 6; y += 3) p.rect(cx + s * k, y, 2, 2, y % 2 ? '#ffffff' : sky[2]).rect(cx + s * k, y + 2, 2, 1, gold[3]); part(p, (l) => l.rect(cx + s * k, 54 + n, 2, 7, red[4]).rect(cx + s * k - 1, 57 + n, 4, 4, red[4]).rect(cx + s * k - 1, 54 + n, 4, 1, gold[5]), ink); }
  }
  const arc = (r, n, c, k) => { for (let i = 0; i < n; i++) { const a = Math.PI * (1 + (i + 0.5) / n), x = cx + 0.5 + r * 1.12 * Math.cos(a), y = cy + r * Math.sin(a); if (k > 0) p.line([[cx + (r - 8) * 1.12 * Math.cos(a), cy + (r - 8) * Math.sin(a)], [x, y]], gold[5]); pom(p, x, y, Math.abs(k), c[i % c.length]); } };
  arc(41, 11, [POM.red, POM.sky], 3);
  part(p, (l) => l.poly(Array.from({ length: 30 }, (_, i) => { const a = Math.PI * (1 + i / 29); return [cx + 0.5 + 36 * Math.cos(a), cy + 32 * Math.sin(a)]; }), gold[4]).rect(cx - 35, cy, 72, 5, gold[3]).rect(cx - 35, cy, 72, 1, gold[6]), ink);
  const flower = (x, y, r, c, m) => part(p, (l) => { for (const [a, b] of round_(x, y, r * 0.62, 6, 0.5)) l.oval(a, b, r * 0.45, r * 0.45, c); l.oval(x, y, r * 0.3, r * 0.3, m); }, sky[0]);
  for (let i = 0; i < 9; i++) { const a = Math.PI * (1 + (i + 0.5) / 9); flower(cx + 0.5 + 29 * Math.cos(a), cy - 1 + 26 * Math.sin(a), 5, i % 2 ? sky[3] : sky[2], i % 2 ? red[4] : gold[5]); }
  for (let i = 0; i < 5; i++) { const a = Math.PI * (1 + (i + 0.5) / 5); if (i !== 2) flower(cx + 0.5 + 18 * Math.cos(a), cy - 2 + 15 * Math.sin(a), 5, i % 2 ? sky[2] : sky[3], red[4]); }
  for (let x = cx - 33; x < cx + 36; x += 4) p.oval(x, cy + 3, 1, 1, '#ffffff');
  // The phoenix: tail up behind, wings out, and a pearl in its beak.
  for (const [a, b] of [[-19, -38], [19, -38], [-10, -45], [10, -45], [0, -48]]) { part(p, (l) => l.curve([[cx, cy - 16], [cx + a * 0.5, cy + b * 0.62], [cx + a, cy + b]], sky[1], [2, 2, 4]).oval(cx + a, cy + b, 3, 4, sky[1]), ink); p.oval(cx + a, cy + b, 2, 2.4, gold[5]).oval(cx + a, cy + b, 1, 1, red[4]); }
  for (const s of [-1, 1]) part(p, (l) => { for (const [i, c] of [[2, sky[0]], [1, sky[2]], [0, gold[5]]]) l.blob([[cx + s * 3, cy - 17 + i * 4], [cx + s * 9, cy - 24 + i * 6], [cx + s * (22 - i * 2), cy - 29 + i * 8], [cx + s * (17 - i * 2), cy - 17 + i * 5], [cx + s * 4, cy - 9 + i * 3]], c); for (const k of [8, 12, 16]) l.line([[cx + s * k, cy - 20 + (k - 8) * -0.3], [cx + s * (k - 2), cy - 8]], gold[3]); }, ink);
  part(p, (l) => l.blob([[cx - 5, cy - 14], [cx, cy - 19], [cx + 5, cy - 14], [cx + 4, cy - 5], [cx, cy - 1], [cx - 4, cy - 5]], red[4]).curve([[cx, cy - 15], [cx - 3, cy - 20], [cx - 1, cy - 25], [cx + 1, cy - 28]], gold[5], [6, 4, 3]).oval(cx + 1, cy - 29, 3, 2.6, gold[5]).line([[cx - 1, cy - 31], [cx - 4, cy - 32]], red[4], 2).line([[cx, cy - 32], [cx - 1, cy - 35]], red[4], 2).poly([[cx + 3, cy - 30], [cx + 7, cy - 28], [cx + 3, cy - 27]], gold[6]), ink);
  p.rect(cx + 2, cy - 30, 1, 2, ink).rect(cx + 7, cy - 26, 2, 2, '#ffffff').rect(cx + 7, cy - 23, 2, 2, '#ffffff').rect(cx + 7, cy - 20, 2, 3, red[4]);
  for (const [x, y] of [[-2, -12], [2, -12], [0, -9], [-2, -6], [2, -6]]) p.dots([[cx + x - 1, cy + y], [cx + x, cy + y + 1], [cx + x + 1, cy + y]], gold[5]);

  // The general's helmet, whose plumes never fit in any room.
  const plume = (list) => {
    const q = smooth(list, false, 16), side = (i, r) => { const [a, b] = q[i - 1], [x, y] = q[i], d = Math.hypot(x - a, y - b) || 1; return [[x - ((b - y) / d) * r, y - ((x - a) / d) * r], [x + ((b - y) / d) * r, y + ((x - a) / d) * r]]; };
    part(p, (l) => { l.line(q, gold[4], [4, 4, 3, 2]); for (let i = 5; i < q.length - 6; i += 5) { const r = 3.4 - (i / q.length) * 1.6, [a, b] = side(i, r), [c, d] = side(i - 1, r * 0.4); l.line([a, c], wood[2]).line([b, d], wood[2]).line([c, d], wood[1]); } l.line(q, gold[6]); }, ink);
  };
  plume([[180, 52], [172, 34], [152, 14], [122, 6], [92, 12], [80, 22]]);
  plume([[186, 52], [192, 32], [208, 14], [230, 8], [250, 14], [258, 26]]);
  part(p, (l) => l.rect(180, 78, 6, 5, wood[1]).rect(174, 82, 18, 4, wood[2]).rect(174, 82, 18, 1, gold[4]).blob([[174, 68], [192, 68], [190, 76], [183, 80], [176, 76]], cream), ink);
  part(p, (l) => l.blob([[166, 69], [167, 56], [174, 48], [183, 45], [192, 48], [199, 56], [200, 69]], sky[1]).each((c, x) => (x < 176 ? sky[2] : x > 192 ? sky[0] : c)).poly([[162, 68], [168, 64], [170, 80], [165, 82]], red[4]).poly([[204, 68], [198, 64], [196, 80], [201, 82]], red[3]).rect(164, 65, 38, 5, gold[4]).rect(164, 65, 38, 1, gold[6]).poly([[177, 65], [183, 52], [189, 65]], gold[5]).rect(182, 36, 3, 10, gold[5]).poly([[178, 40], [183, 32], [189, 40]], gold[4]), ink);
  p.oval(183, 60, 2, 2, red[4]); for (const [x, c] of [[168, POM.red], [175, POM.gold], [183, POM.red], [191, POM.gold], [198, POM.red]]) pom(p, x, 72 - Math.abs(x - 183) * 0.1, 3, c);

  // Paint, brushes, a fan, and two swords that are made of bamboo.
  part(p, (l) => l.poly([[96, 86], [82, 74], [88, 68], [96, 65], [104, 68], [110, 74]], cream).poly([[96, 86], [92, 81], [96, 79], [100, 81]], wood[2]), ink);
  for (const [x, y] of [[84, 73], [90, 68], [96, 66], [103, 68], [108, 73]]) p.line([[96, 85], [x, y]], gold[4]); part(p, (l) => l.oval(93, 73, 1.6, 1.6, red[4]).oval(100, 73, 1.6, 1.6, red[4]).oval(97, 70, 1.6, 1.6, red[5]), null);
  for (const [x, c] of [[122, red[4]], [131, '#ffffff'], [140, black]]) part(p, (l) => l.rect(x, 82, 7, 4, sky[2]).rect(x, 82, 7, 1, sky[3]).rect(x + 1, 81, 5, 1, c), ink);
  part(p, (l) => l.rect(151, 78, 7, 8, sky[1]).rect(151, 78, 2, 8, sky[3]).line([[153, 77], [151, 69]], gold[4]).line([[155, 77], [156, 67]], wood[2]).line([[156, 77], [160, 71]], gold[5]).rect(150, 67, 2, 3, black).rect(155, 65, 2, 3, red[4]), ink);
  return p;
};
