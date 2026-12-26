// Our own: filming a keyboard, on a day when the keyboard is not the star.
import { Pic, bands, mix, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A white cat standing on a keyboard with its nose against the camera, and that nose filling the screen.';

const mid = '#6d8a92', haze = '#85999f', white = '#f1f3f3', ink = '#1f2e35', blue = shades('#6d8a92'), deep = '#3d535b', steel = shades('#5d6b72'), pink = '#e8a7a9', amber = '#e6b65c', red = '#d9535a', shade = '#c6d1d4', sky = '#5fa3c4';
const dim = { [white]: shade, [shade]: '#a9b8bd' };

/** A piece of cat: a shape, its markings, the shade along its foot, and a line round it. */
function fur(p, draw, marks, dx = 1, dy = 4) {
  const l = p.layer(), q = p.layer(); draw(l); marks?.(q);
  l.put(q, 0, 0, { only: (x, y) => l.has(x, y) });
  const was = l.layer().put(l);
  l.each((c, x, y) => (was.has(x + dx, y + dy) ? c : dim[c] ?? c)).outline(ink);
  p.put(l); return l;
}

export default (w, h) => {
  // The wall, with wedges of foam on it so that the switches sound nice.
  const p = new Pic(w, h, bands([mid, '#78919a', haze], (x, y) => y / 90, { soft: 0.6 }));
  for (let j = 0; j < 4; j++) for (let i = 0; i < 7; i++) { const x = 98 + i * 14, y = 4 + j * 14; p.rect(x, y, 13, 13, deep); for (let k = 0; k < 3; k++) (i + j) % 2 ? p.rect(x + k * 4 + 1, y + 1, 2, 11, blue[3]).rect(x + k * 4 + 1, y + 1, 1, 11, mid) : p.rect(x + 1, y + k * 4 + 1, 11, 2, blue[3]).rect(x + 1, y + k * 4 + 1, 11, 1, mid); }

  // A big soft lamp on the left, and what it lights.
  const lit = (k) => (x, y) => (k || (x + y) % 2 ? '#9fb2b7' : null);
  p.poly([[41, 10], [156, 92], [-1, 92], [-1, 40]], lit(0)).poly([[38, 12], [146, 92], [-1, 92], [-1, 40]], lit(1));
  part(p, (l) => l.poly([[-4, -4], [36, -4], [43, 12], [12, 44], [-4, 40]], steel[2]).poly([[36, -4], [43, 12], [12, 44], [2, 34]], '#f8efcf').poly([[36, -4], [39, 2], [6, 39], [2, 34]], shade), ink);
  p.line([[20, 14], [27, 28]], shade).line([[29, 5], [36, 19]], shade);

  // The desk, and a mat that is thicker than most.
  p.rect(0, 92, w, 23, '#b9c5c8').rect(0, 92, w, 1, ink).rect(0, 93, w, 1, white);
  part(p, (l) => l.poly([[14, 97], [184, 97], [192, 107], [6, 107]], blue[4]).rect(6, 107, 187, 5, blue[2]).rect(6, 107, 187, 1, blue[6]), ink);
  // The keyboard that all this is about, from the front.
  part(p, (l) => l.poly([[36, 90], [140, 90], [146, 101], [30, 101]], steel[2]).rect(30, 101, 117, 4, steel[1]).rect(30, 101, 117, 1, steel[3]), ink);
  for (let j = 0; j < 3; j++) for (let i = 0; i < 15; i++) { const y = 91 + j * 3 + (j > 1 ? 1 : 0), L = 37 - j * 2, W = (102 + j * 4) / 15, x = Math.round(L + i * W), n = Math.round(L + (i + 1) * W) - x - 1, c = (i === 0 && j === 0) || (i === 14 && j === 1) ? [amber, '#b98a3a'] : i < 1 || i > 13 ? [blue[5], blue[3]] : [white, '#a9b8bd']; p.rect(x, y, n, 3, c[1]).rect(x, y, n, 2, c[0]); }

  // The camera on its short legs, and the lead to the screen.
  p.curve([[178, 62], [190, 74], [186, 90], [200, 96], [214, 92]], ink, 2);
  part(p, (l) => l.line([[163, 74], [150, 97]], steel[2], 3).line([[165, 74], [180, 97]], steel[1], 3).line([[164, 74], [165, 99]], steel[3], 3).rect(158, 70, 13, 5, steel[4]), ink);
  part(p, (l) => l.rect(150, 40, 32, 30, steel[2]).rect(150, 40, 32, 3, steel[4]).rect(158, 34, 15, 6, steel[2]).rect(158, 34, 15, 1, steel[4]).rect(176, 43, 6, 27, steel[1]).rect(170, 37, 8, 3, amber), ink);
  part(p, (l) => l.rect(142, 44, 9, 22, steel[1]).rect(139, 42, 5, 26, steel[3]).rect(142, 44, 9, 2, steel[3]).rect(146, 46, 1, 20, steel[4]), ink);
  p.rect(155, 47, 3, 3, red).rect(155, 54, 14, 1, steel[4]).rect(155, 58, 14, 1, steel[4]).rect(155, 62, 14, 1, steel[4]);

  // A microphone on a long arm, in a furry coat of its own.
  part(p, (l) => l.line([[262, 8], [186, 14]], steel[3], 3), ink);
  part(p, (l) => { l.oval(170, 14, 18, 7, '#a9b8bd'); for (let x = 154; x < 188; x += 4) l.line([[x, 20 - Math.abs(x - 170) * 0.2], [x - 2, 24 - Math.abs(x - 170) * 0.25]], '#a9b8bd', 2); }, ink);
  for (let x = 157; x < 186; x += 5) p.line([[x, 10 + (x % 3)], [x - 2, 14 + (x % 3)]], white).line([[x + 1, 17], [x - 1, 20]], mid);

  // The screen, which has the nose on it.
  part(p, (l) => l.rect(224, 78, 10, 14, steel[2]).oval(229, 93, 16, 2.4, steel[3]).rect(199, 26, 60, 53, steel[1]).rect(199, 26, 60, 1, steel[4]), ink);
  const lens = (x, y) => x > 201 && x < 257 && y > 28 && y < 75, shot = p.layer().rect(202, 29, 55, 46, white);
  shot.oval(204, 34, 13, 15, ink).oval(203, 33, 11, 13, sky).oval(204, 34, 6, 10, ink).oval(201, 28, 3, 3, white).oval(256, 34, 13, 15, ink).oval(257, 33, 11, 13, sky).oval(256, 34, 6, 10, ink).oval(253, 28, 2, 3, white);
  shot.blob([[217, 45], [230, 42], [243, 45], [240, 53], [230, 59], [220, 53]], pink).blob([[219, 46], [230, 43], [241, 46], [236, 48], [224, 48]], '#f3c4c4').oval(225, 51, 2, 1.4, '#a8646c').oval(235, 51, 2, 1.4, '#a8646c').line([[230, 59], [230, 65]], ink, 2).curve([[230, 65], [224, 70], [215, 68]], ink, 2).curve([[230, 65], [236, 70], [245, 68]], ink, 2);
  for (const s of [-1, 1]) for (const k of [0, 1, 2]) shot.dot(230 + s * (13 + k * 4), 58 + (k % 2) * 3, haze).line([[230 + s * 16, 56 + k * 3], [230 + s * 30, 52 + k * 5]], haze);
  shot.rect(205, 68, 4, 4, red);
  p.put(shot, 0, 0, { only: lens });

  // The cat, walking over the keys: far legs, tail, body, near legs.
  const leg = (path, wide, c = white) => fur(p, (l) => l.curve(path, c, wide), null, -1, 2);
  leg([[58, 68], [62, 80], [58, 88], [63, 95]], [13, 8, 7, 7], shade); leg([[108, 66], [114, 80], [116, 94]], [12, 8, 8], shade);
  fur(p, (l) => l.curve([[38, 58], [26, 50], [22, 36], [27, 24], [36, 21]], white, [9, 9, 8, 7, 5]));
  fur(p, (l) => l.blob([[32, 66], [34, 53], [48, 47], [70, 48], [92, 46], [108, 44], [118, 54], [114, 68], [100, 75], [70, 74], [46, 78], [36, 76]], white), null, 2, 6);
  fur(p, (l) => l.blob([[34, 60], [46, 54], [56, 62], [54, 74], [46, 82], [47, 92], [51, 96], [40, 97], [37, 86], [33, 74]], white), null, 2, 2);
  fur(p, (l) => l.curve([[100, 62], [100, 78], [102, 94]], white, [14, 9, 9]).oval(104, 95, 5, 3, white), null, 2, 1);
  p.poly([[40, 56], [50, 54], [52, 62], [38, 62]], white).poly([[92, 52], [110, 52], [106, 64], [94, 62]], white);
  for (const [x, y] of [[62, 56], [72, 60], [82, 55], [66, 66]]) p.line([[x, y], [x + 4, y + 1]], shade);
  // Its head, from the side.
  fur(p, (l) => l.poly([[108, 40], [106, 18], [121, 30]], white).poly([[119, 30], [126, 17], [130, 34]], white).blob([[106, 44], [109, 33], [119, 28], [128, 31], [133, 38], [138, 44], [137, 51], [128, 56], [115, 57], [108, 53]], white), null, 1, 4);
  p.poly([[109, 34], [109, 24], [117, 31]], pink).rect(136, 44, 3, 3, pink).dot(136, 43, pink).line([[132, 51], [136, 50]], ink);
  p.oval(127, 40, 4, 4, ink).oval(127.5, 40, 3, 3, sky).rect(128, 38, 2, 5, ink).dot(127, 38, white);
  p.line([[128, 49], [114, 48]], haze).line([[128, 51], [115, 53]], haze);
  return p;
};
