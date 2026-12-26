// Our own: a vampire brushing the two that matter, before a mirror that is no help.
import { Pic, bands, noise, shades } from '../kit.mjs';
import { part, stars } from '../bits.mjs';

export const shows = 'A vampire in striped pyjamas brushing his fangs, and a mirror that shows only the toothbrush.';

const ink = '#0d1521', night = '#141f2f', navy = '#1d2a3d', slate = '#2a4256', teal = shades('#35616e'), blue = shades('#668b9e'), pale = '#c3d6d9', white = '#eef4f1', wine = '#8a3a55', plum = '#5a2740', flame = '#f3cf8b', skin = '#b5ccd0';

/** A bat asleep, wrapped in its wings, head down. */
function bat(p, x, y, k) {
  part(p, (l) => {
    l.rect(x - 2, y, 1, 4, navy).rect(x + 2, y, 1, 4, navy);
    l.blob([[x, y + 2], [x - 6, y + 8], [x - 6, y + 17], [x - 2, y + 25 + k], [x + 2, y + 25 + k], [x + 6, y + 17], [x + 6, y + 8]], navy);
    l.line([[x, y + 5], [x, y + 22]], night).line([[x - 3, y + 8], [x - 3, y + 20]], slate).line([[x + 3, y + 8], [x + 3, y + 20]], night);
    l.oval(x, y + 27 + k, 4, 4, blue[2]).poly([[x - 5, y + 29 + k], [x - 1, y + 30 + k], [x - 4, y + 36 + k]], blue[2]).poly([[x + 1, y + 30 + k], [x + 5, y + 29 + k], [x + 4, y + 36 + k]], blue[2]);
  }, ink);
  p.line([[x - 3, y + 27 + k], [x - 1, y + 27 + k]], ink).line([[x + 1, y + 27 + k], [x + 3, y + 27 + k]], ink).dot(x - 1, y + 23 + k, white).dot(x + 1, y + 23 + k, white);
}

export default (w, h) => {
  const lamp = (x, y) => Math.min(Math.hypot(x - 110, y - 30), Math.hypot(x - 216, y - 26) * 1.2);
  const p = new Pic(w, h, bands([teal[4], teal[3], '#2b505d', '#264656', slate], (x, y) => lamp(x, y) / 86, { soft: 0.6 }));
  // Damask paper above, tiles below.
  for (let j = 0; j < 5; j++) for (let i = 0; i < 17; i++) { const x = i * 17 + (j % 2) * 8, y = 6 + j * 14, c = lamp(x, y) < 34 ? teal[5] : teal[2]; p.line([[x, y - 4], [x - 3, y], [x, y + 4], [x + 3, y], [x, y - 4]], c).dot(x, y, c); }
  p.rect(0, 66, w, 28, bands([blue[3], blue[2], teal[2]], (x) => Math.abs(x - 140) / 150, { soft: 0.7 })).rect(0, 65, w, 2, blue[5]).rect(0, 67, w, 1, ink);
  for (let y = 67; y < 94; y += 9) { p.rect(0, y + 8, w, 1, slate); for (let x = (y % 2) * 6; x < w; x += 12) p.rect(x, y, 1, 8, slate); }
  // Floor.
  for (let y = 94; y < h; y++) for (let x = 0; x < w; x++) { const d = (y - 86) / 14, u = (x - 130) / d; p.dot(x, y, (Math.floor(u / 13 + 100) + (y < 98 ? 0 : y < 105 ? 1 : 2)) % 2 ? navy : blue[3]); }
  p.rect(0, 93, w, 2, ink);

  // The window: the valley, and the morning that he would rather miss.
  const pane = part(p, (l) => l.poly([[12, 70], [12, 30], [18, 17], [28, 8], [40, 2], [52, 8], [62, 17], [68, 30], [68, 70]], navy), blue[5]);
  pane.outline(ink);
  p.put(pane);
  const view = pane.layer().all(bands([night, navy, slate, teal[3], blue[4], '#a9c3c6'], (x, y) => (y + 6) / 66, { soft: 0.6 }));
  stars(view, 60, [pale, white, blue[4]], 6, (x, y) => y < 34 && x < 80);
  for (let x = 0; x < 80; x++) { const a = Math.round(54 - 9 * noise(x / 9, 1, 3)), b = Math.round(64 - 8 * noise(x / 7, 2, 5)); for (let y = a; y < 80; y++) view.dot(x, y, y < b ? teal[2] : night); }
  view.poly([[50, 60], [50, 46], [52, 41], [54, 46], [54, 50], [58, 50], [58, 41], [60, 36], [62, 41], [62, 60]], navy).dot(52, 48, flame).dot(60, 45, flame);
  for (const [x, y] of [[24, 24], [33, 30], [52, 21]]) view.dots([[x - 4, y - 1], [x - 3, y - 2], [x - 2, y - 1], [x - 1, y], [x, y], [x + 1, y], [x + 2, y - 1], [x + 3, y - 2], [x + 4, y - 1], [x, y + 1]], ink);
  p.put(view, 0, 0, { only: (x, y) => pane.has(x, y) && ![ink, blue[5]].includes(pane.get(x, y)) });
  p.rect(39, 3, 3, 67, ink).rect(40, 3, 1, 67, blue[4]).rect(12, 34, 57, 3, ink).rect(12, 35, 57, 1, blue[4]);

  // The bath, with somebody small in it.
  for (const x of [14, 72]) part(p, (l) => l.blob([[x - 3, 98], [x + 5, 98], [x + 3, 104], [x + 5, 109], [x - 3, 109], [x - 1, 104]], blue[4]), ink);
  part(p, (l) => l.blob([[4, 76], [84, 76], [84, 86], [78, 97], [66, 102], [20, 102], [8, 96], [3, 86]], (x, y) => (y > 95 || x > 76 ? blue[4] : y > 88 ? '#9fbac1' : pale)).line([[10, 82], [10, 90]], white), ink);
  part(p, (l) => l.rect(1, 74, 87, 4, pale).rect(1, 74, 87, 1, white).rect(1, 77, 87, 1, blue[4]), ink);
  part(p, (l) => { for (const [x, y, r] of [[10, 72, 4], [18, 71, 5], [46, 71, 5], [54, 69, 6], [64, 71, 5], [72, 69, 5], [79, 72, 3]]) l.oval(x, y, r, r - 1, white); l.each((c, x, y) => (y > 74 ? null : y > 71 ? pale : c)); for (let i = 0; i < l.px.length; i++) if (Math.floor(i / w) > 73) l.px[i] = null; }, blue[4]);
  part(p, (l) => l.oval(33, 69, 7, 4, flame).oval(29, 63, 4, 4, flame).poly([[22, 64], [26, 63], [26, 66]], wine).poly([[31, 69], [34, 60], [37, 63], [41, 59], [41, 68]], navy).poly([[26, 60], [26, 55], [29, 59]], navy).poly([[30, 59], [33, 55], [33, 60]], navy).each((c, x, y) => (c === flame && y > 70 ? '#d9a864' : c)), ink);
  p.dot(28, 63, ink);
  for (const [x, y, r] of [[78, 58, 2], [84, 49, 1.4], [89, 61, 1.4]]) p.ring(x, y, r, r, white);

  // A candle on the wall at each end of the basin.
  for (const [x, y] of [[110, 40], [217, 38]]) { part(p, (l) => l.rect(x - 1, y, 4, 9, white).rect(x + 2, y, 1, 9, pale).rect(x - 4, y + 9, 10, 2, blue[5]).line([[x, y + 11], [x, y + 16]], blue[4], 2), ink); part(p, (l) => l.blob([[x, y - 2], [x - 1, y - 5], [x + 1, y - 10], [x + 3, y - 5], [x + 2, y - 2]], flame).rect(x + 1, y - 5, 1, 3, white), wine); }

  // The mirror: the far wall, and one toothbrush at work.
  part(p, (l) => { l.oval(146, 36, 24, 30, blue[4]); for (let i = 0; i < 12; i++) l.oval(146 + 24 * Math.cos(i * Math.PI / 6), 36 + 30 * Math.sin(i * Math.PI / 6), 3, 3, blue[5]); l.poly([[138, 8], [146, 0], [154, 8]], blue[5]).oval(146, 6, 2, 2, wine); }, ink);
  const glass = p.layer().oval(146, 36, 20, 26, (x, y) => (y > 48 ? '#9fbac1' : pale)).outline(ink);
  p.put(glass);
  for (const [a, b] of [[130, 32], [134, 38]]) p.line([[a, b], [a + 13, b - 18]], white, a === 130 ? 2 : 1);
  for (let y = 48; y < 62; y += 7) for (let x = 126; x < 168; x++) if (glass.has(x, y) && glass.get(x, y) !== ink) p.dot(x, y, blue[4]);
  part(p, (l) => l.line([[143, 41], [162, 44]], wine, 2).line([[144, 37], [150, 38]], white, 3), ink);
  for (const [x, y, r] of [[141, 36, 1.4], [138, 32, 1], [144, 32, 1]]) p.ring(x, y, r, r, blue[3]);

  // Basin, tap, paste, and a cup with a brush for guests.
  part(p, (l) => l.poly([[139, 84], [153, 84], [150, 100], [156, 109], [136, 109], [142, 100]], (x) => (x > 148 ? blue[4] : x > 144 ? '#9fbac1' : pale)), ink);
  part(p, (l) => l.blob([[118, 74], [174, 74], [172, 81], [162, 88], [130, 88], [120, 81]], (x, y) => (y > 84 || x > 166 ? blue[4] : pale)).rect(116, 72, 60, 4, pale).rect(116, 72, 60, 1, white), ink);
  part(p, (l) => l.rect(144, 65, 4, 7, blue[5]).rect(140, 65, 5, 2, blue[5]).rect(140, 67, 2, 2, blue[4]).rect(146, 62, 3, 2, blue[5]), ink);
  part(p, (l) => l.line([[124, 66], [122, 58]], flame, 1).rect(120, 57, 3, 3, white).rect(121, 65, 7, 7, blue[3]).rect(121, 65, 2, 7, blue[5]), ink);
  part(p, (l) => l.poly([[155, 69], [165, 67], [165, 72], [155, 72]], white).rect(158, 68, 3, 4, wine).rect(153, 69, 2, 3, wine), ink);

  // The gentleman himself: cape, pyjamas, collar, head.
  p.oval(196, 109, 32, 3, ink);
  part(p, (l) => l.blob([[186, 50], [181, 66], [180, 86], [174, 108], [196, 110], [224, 108], [219, 84], [213, 62], [203, 49]], (x) => (x > 210 ? night : navy)), ink);
  for (const [a, b, c, d] of [[204, 62, 210, 107], [198, 70, 201, 107]]) p.line([[a, b], [c, d]], slate);
  part(p, (l) => l.poly([[180, 54], [193, 52], [194, 80], [192, 105], [178, 105], [179, 80]], (x, y) => ((x + (y > 80 ? 1 : 0)) % 5 < 2 ? blue[3] : pale)).line([[186, 86], [186, 105]], ink), ink);
  p.line([[194, 54], [196, 80], [193, 108]], wine, 2);
  for (const x of [174, 185]) part(p, (l) => l.blob([[x - 3, 110], [x - 2, 105], [x + 4, 103], [x + 8, 106], [x + 8, 110]], navy).poly([[x - 1, 105], [x, 101], [x + 2, 104]], navy).poly([[x + 3, 104], [x + 5, 100], [x + 6, 104]], navy).dot(x - 1, 107, flame).dot(x + 2, 107, flame), ink);
  part(p, (l) => l.poly([[198, 54], [204, 44], [212, 24], [213, 44], [206, 58]], wine).poly([[211, 26], [213, 24], [214, 46], [207, 58], [204, 58], [211, 44]], navy), ink);
  part(p, (l) => {
    l.blob([[179, 28], [184, 23], [194, 21], [203, 27], [204, 38], [199, 48], [189, 52], [183, 49], [181, 43], [178, 41], [177, 38], [180, 34]], skin);
    l.each((c, x, y) => (x + y * 0.6 > 226 ? blue[4] : c));
    l.blob([[180, 28], [186, 19], [197, 17], [206, 24], [208, 37], [204, 44], [201, 36], [197, 29], [191, 27], [186, 31], [184, 26]], night);
    l.poly([[196, 39], [205, 28], [203, 40], [199, 44]], skin).line([[199, 40], [203, 33]], blue[3]);
  }, ink);
  p.line([[190, 20], [201, 23], [205, 33]], slate).line([[182, 31], [188, 33]], ink).rect(183, 35, 4, 2, white).rect(183, 35, 2, 2, ink).line([[183, 38], [186, 38]], blue[3]);
  part(p, (l) => l.poly([[180, 58], [174, 52], [167, 50], [167, 57], [175, 65], [188, 71], [193, 60]], (x, y) => ((x - y + 90) % 5 < 2 ? blue[3] : pale)), ink);
  part(p, (l) => l.line([[163, 45], [180, 45]], wine, 2).line([[177, 43], [183, 43]], white, 2), ink);
  part(p, (l) => l.oval(167, 47, 3, 4, skin).line([[164, 45], [164, 49]], blue[4]), ink);
  p.oval(183, 46, 3, 2, white).oval(180, 48, 1.4, 1.4, white).dot(184, 48, pale).line([[187, 44], [189, 46]], ink).rect(186, 46, 1, 3, white);

  // Towels, and lodgers.
  part(p, (l) => l.rect(226, 14, 34, 2, blue[5]).rect(226, 11, 2, 8, blue[4]), ink);
  bat(p, 234, 16, 0); bat(p, 254, 16, 3);
  part(p, (l) => l.rect(240, 14, 8, 24, wine).rect(240, 14, 8, 1, '#b05a72').rect(246, 15, 2, 23, plum).rect(240, 33, 8, 2, pale), ink);
  // A basket with the other capes.
  part(p, (l) => l.blob([[231, 84], [236, 76], [246, 78], [254, 74], [260, 82], [260, 88], [230, 88]], navy).line([[236, 79], [243, 86]], wine, 2).line([[252, 77], [248, 86]], slate), ink);
  part(p, (l) => l.poly([[228, 86], [262, 86], [260, 109], [232, 109]], (x, y) => ((Math.floor(x / 4) + Math.floor(y / 3)) % 2 ? blue[4] : blue[2])).rect(227, 85, 35, 3, blue[5]), ink);
  return p;
};
