// Our own: a sorting office, and the parcels that everybody there has an opinion about.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'Parcels on a belt in a sorting office: one has eyes, one has a tail, and one is clearly a goose.';

const card = ['#6e4a2c', '#9d7344', '#b48b5b', '#cca273', '#ddb98c', '#ecd3ab'], ink = '#35241a', paper = '#f6ead2', wall = ['#a88460', '#b99570', '#c8a680', '#d5b793'], red = shades('#c14f3e'), blue = shades('#4b7da3'), steel = ['#3d3a3c', '#59544f', '#7d766c', '#a39b8d', '#c9c1b0'], skin = '#e0a37c', gold = '#ffdf96';

export default (w, h) => {
  const p = new Pic(w, h, wall[2]);
  // The hall: a roof of beams, high windows with the evening in them, and cages against the wall.
  p.rect(0, 0, w, 9, wall[0]); for (let x = -8; x < w; x += 18) p.line([[x, 8], [x + 9, 1], [x + 18, 8]], card[0]); p.rect(0, 0, w, 1, card[0]).rect(0, 8, w, 2, card[0]);
  for (let x = 6; x < w; x += 43) { p.rect(x, 14, 35, 17, wall[0]).rect(x + 1, 15, 33, 15, bands(['#f6e3b8', '#f3cf97', '#ecba82'], (a, b) => (b - 15) / 15, { soft: 0.6 })); for (const i of [11, 22]) p.rect(x + i, 15, 1, 15, wall[0]); p.rect(x, 22, 35, 1, wall[0]).rect(x - 1, 31, 37, 1, wall[3]); }
  p.rect(0, 58, w, 33, wall[1]).rect(0, 58, w, 1, wall[0]);
  for (let x = 2; x < w; x += 37) { p.rect(x, 48, 32, 43, card[0]).rect(x + 1, 49, 30, 42, wall[0]); for (let i = 0; i < 9; i++) { const a = x + 2 + (i % 3) * 9 + Math.floor(hash(i, x, 1, 1) * 2), t = 90 - Math.floor(i / 3) * 12, n = 7 + Math.floor(hash(i, x, 2, 1) * 3), k = 6 + Math.floor(hash(i, x, 3, 1) * 5); p.rect(a, t - k, n, k, card[2]).rect(a, t - k, n, 1, card[3]).rect(a + 3, t - k, 1, k, card[1]); } for (let i = 5; i < 31; i += 5) p.rect(x + i, 49, 1, 42, card[0]); for (const y of [61, 73, 85]) p.rect(x, y, 32, 1, card[0]); }
  // The floor.
  p.rect(0, 91, w, h, bands([steel[2], steel[1], steel[1]], (x, y) => (y - 91) / 24, { soft: 0.6 })).rect(0, 91, w, 1, card[0]);
  for (let x = -6; x < w; x += 16) p.poly([[x, 110], [x + 8, 110], [x + 4, 115], [x - 4, 115]], '#e3b04f');

  // The belt under the roof, and the slide that comes down from it.
  const box = (x, foot, wide, high, { deep = 5, tone = card, tape = card[5], label = 1, extra } = {}) => part(p, (l) => {
    const y = foot - high, r = tone.length - 1;
    l.poly([[x, y], [x + deep, y - deep], [x + wide + deep, y - deep], [x + wide, y]], tone[r - 1]).poly([[x + wide, y], [x + wide + deep, y - deep], [x + wide + deep, foot - deep], [x + wide, foot]], tone[r - 4]).rect(x, y, wide + 1, high, tone[r - 2]);
    l.rect(x, foot - 2, wide, 2, tone[r - 3]).line([[x, y], [x + wide, y]], tone[r]);
    const m = Math.round(x + wide / 2), t = Math.max(2, Math.round(wide / 8)); l.rect(m - 1, y, t, Math.round(high * 0.35), tape).poly([[m - 1, y], [m - 1 + t, y], [m - 1 + t + deep, y - deep], [m - 1 + deep, y - deep]], tape);
    if (label) { const a = x + 2, b = y + Math.round(high * 0.5), n = Math.max(5, Math.round(wide * 0.35)); l.rect(a, b, n, Math.max(4, Math.round(n * 0.6)), paper).rect(a + 1, b + 1, n - 3, 1, card[1]); if (n > 7) l.rect(a + 1, b + 3, n - 5, 1, card[1]).rect(a + n - 3, b + 1, 2, 2, red[4]); }
    extra?.(l, y);
  }, ink);
  for (const x of [18, 62, 106]) p.rect(x, 9, 2, 32, steel[1]);
  box(4, 35, 15, 10, { deep: 3 }); box(29, 35, 9, 13, { deep: 3, label: 0 }); box(48, 35, 19, 8, { deep: 3, tone: blue, tape: blue[6], label: 1 }); box(80, 35, 12, 11, { deep: 3 });
  part(p, (l) => { l.rect(-2, 35, 118, 6, steel[2]).rect(-2, 35, 118, 2, steel[0]).rect(-2, 37, 118, 1, steel[3]); for (let x = 2; x < 116; x += 7) l.oval(x, 39, 1, 1, steel[4]); }, ink);
  part(p, (l) => l.poly([[114, 34], [120, 34], [150, 76], [150, 86], [140, 86], [114, 42]], steel[3]).poly([[114, 34], [118, 34], [148, 77], [144, 80]], steel[4]).line([[114, 42], [140, 86]], steel[1]), ink);
  part(p, (l) => l.poly([[126, 37], [136, 31], [143, 41], [133, 47]], red[4]).poly([[126, 37], [136, 31], [138, 34], [128, 40]], red[5]).poly([[130, 34], [132, 33], [139, 43], [137, 45]], red[6]), ink);

  // Somebody behind the belt who has seen a lot, but not this.
  part(p, (l) => {
    l.blob([[206, 90], [207, 66], [213, 61], [227, 61], [233, 66], [234, 90]], blue[3]).poly([[225, 62], [233, 66], [234, 90], [227, 90]], blue[2]).poly([[215, 61], [225, 61], [220, 68]], paper).rect(219, 65, 2, 9, red[3]).rect(210, 74, 5, 1, paper);
    l.line([[209, 67], [203, 78], [213, 82]], blue[4], 5).line([[213, 82], [218, 80]], skin, 4);
    l.line([[231, 67], [240, 61], [231, 48]], blue[2], 5).line([[232, 51], [229, 45]], skin, 4);
    l.oval(220, 51, 7, 8, skin).rect(217, 58, 6, 4, '#c5835f').poly([[212, 48], [212, 42], [218, 39], [226, 40], [229, 46], [229, 48]], blue[2]).rect(209, 47, 14, 2, ink).rect(217, 43, 4, 3, '#e3b04f').rect(226, 48, 3, 6, card[0]);
  }, ink);
  p.rect(214, 51, 2, 2, ink).rect(219, 51, 2, 2, ink).line([[213, 49], [216, 50]], card[0]).line([[214, 57], [218, 56]], card[0]).rect(216, 53, 1, 2, '#c5835f');

  // The main belt with its rollers.
  p.rect(0, 101, w, 7, steel[0]);
  part(p, (l) => { l.rect(-2, 85, w + 4, 13, steel[2]).rect(-2, 85, w + 4, 4, steel[0]).rect(-2, 89, w + 4, 1, steel[4]).rect(-2, 96, w + 4, 2, steel[1]); for (let x = 5; x < w; x += 11) l.oval(x, 93, 2, 2, steel[4]).dot(x, 93, steel[0]); for (const x of [30, 100, 170, 240]) l.rect(x, 98, 5, 12, steel[2]).rect(x + 4, 98, 1, 12, steel[1]).rect(x - 2, 110, 9, 2, steel[1]); }, ink);

  // The box that looks back.
  box(8, 87, 47, 36, { deep: 9, extra: (l, y) => l.rect(20, y + 6, 24, 9, card[1]).rect(21, y + 7, 22, 7, ink).oval(27, y + 10, 2.6, 2.6, gold).oval(37, y + 10, 2.6, 2.6, gold).rect(28, y + 9, 2, 3, ink).rect(38, y + 9, 2, 3, ink) });
  // The goose. It has been wrapped with great care.
  const goose = part(p, (l) => {
    l.blob([[77, 73], [81, 67], [93, 65], [107, 67], [117, 60], [119, 66], [115, 79], [107, 86], [87, 86], [79, 81]], card[4]);
    l.line([[84, 74], [79, 63], [83, 52]], card[4], [13, 8, 7]).oval(82, 50, 6, 5, card[4]).poly([[78, 48], [69, 51], [69, 53], [78, 54]], card[5]);
  }, ink);
  goose.each((c, x, y) => (c !== card[4] ? c : y > 80 || (x > 84 && y > 56 && y < 64) || (x > 114 && y > 66) ? card[2] : y > 76 || (x > 83 && y > 50 && y < 66 && x < 92) ? card[3] : (x < 81 && y < 68 && y > 53) || (y < 70 && x > 86) || y < 48 ? card[5] : c)); p.put(goose);
  for (const s of [[[93, 65], [90, 75], [93, 86]], [[78, 75], [97, 78], [116, 74]], [[76, 61], [80, 63], [86, 60]]]) p.curve(s, red[3]);
  p.line([[86, 69], [83, 73]], card[1]).line([[102, 69], [109, 72]], card[1]).line([[101, 83], [107, 80]], card[1]).line([[79, 56], [82, 58]], card[1]).line([[90, 75], [86, 73]], red[3]).line([[90, 75], [87, 79]], red[3]).line([[90, 75], [94, 72]], red[3]);
  part(p, (l) => l.poly([[97, 78], [101, 76], [110, 80], [107, 85], [99, 82]], '#fffaf0').line([[102, 79], [106, 81]], card[1]), ink);
  // The box with a tail, and two that behave.
  part(p, (l) => l.curve([[166, 60], [168, 48], [162, 40], [164, 31], [171, 30]], '#8a6a55', [6, 5, 5, 4]).each((c, x, y) => (Math.floor((y + (x - 160) * 0.4) / 4) % 2 ? c : steel[0])), ink);
  box(148, 87, 34, 25, { deep: 7, extra: (l, y) => { for (const a of [155, 161, 167, 173]) l.oval(a + 1, y + 7, 1, 1, ink); } });
  part(p, (l) => l.poly([[148, 62], [155, 55], [147, 49], [139, 56]], card[4]).line([[148, 62], [155, 55]], card[5]), ink);
  box(188, 87, 14, 10, { deep: 4, tone: red, tape: red[6], label: 0 }); box(236, 87, 21, 17, { deep: 5 }); box(238, 70, 14, 9, { deep: 4, label: 0 });
  return p;
};
