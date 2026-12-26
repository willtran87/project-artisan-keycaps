// Our own: the back seat of a car on the way home at night, with one more level to go.
import { Pic, bands, hash, mix, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A child on the back seat at night, face lit green by a pocket game, and a dog asleep on the rest of the seat.';

const ink = '#15151f', night = shades('#3a3a5c'), seat = shades('#6f6c6e'), beige = shades('#b7b5b1'), glow = shades('#82a060'), red = shades('#b8424a'), lamp = '#ffd98c';

export default (w, h) => {
  const p = new Pic(w, h, night[1]);
  // Out of the rear window: hills, the road we came by, and lamps getting smaller along it.
  p.rect(0, 0, w, 60, bands([night[2], night[3], night[3], night[4], '#55547c', '#6f6c90'], (x, y) => y / 36, { soft: 0.6 }));
  for (let i = 0; i < 26; i++) p.dot(hash(i, 1, 3, 3) * w, hash(i, 2, 3, 3) * 20, i % 3 ? night[5] : beige[6]);
  p.blob([[-10, 40], [30, 27], [74, 31], [110, 34], [128, 35], [150, 34], [190, 26], [230, 24], [270, 36], [270, 60], [-10, 60]], night[1]);
  p.poly([[126, 34], [130, 34], [206, 60], [50, 60]], seat[2]);
  for (const [y, n] of [[37, 1], [40, 2], [44, 3]]) p.rect(128 - (n >> 1), y, n, n, beige[4]);
  for (const [x, y, n] of [[138, 34, 7], [146, 36, 12], [160, 40, 20], [186, 46, 34]]) p.rect(x, y - n, Math.max(1, n >> 4), n, ink).line([[x, y - n], [x - n * 0.3, y - n - 1]], ink).oval(x - n * 0.32, y - n + 0.5, n / 18, n / 24, lamp);
  for (const [x, y, n] of [[119, 34, 6], [111, 36, 11], [96, 40, 19], [70, 46, 33]]) p.rect(x, y - n, Math.max(1, n >> 4), n, ink).line([[x, y - n], [x + n * 0.3, y - n - 1]], ink).oval(x + n * 0.32, y - n + 0.5, n / 18, n / 24, lamp);
  p.rect(131, 38, 2, 1, '#fff4d0').rect(135, 38, 2, 1, '#fff4d0');
  // Rain that runs sideways, because we are moving.
  for (const [x, y, n] of [[36, 14, 9], [46, 22, 6], [60, 9, 8], [104, 10, 10], [122, 19, 7], [142, 12, 9], [166, 20, 6], [196, 11, 11], [206, 21, 8], [214, 30, 7], [30, 34, 8], [80, 27, 7]]) p.line([[x, y], [x + n, y + n * 0.35]], night[6]).dot(x, y, beige[5]);

  // The roof, the pillars and the shelf round the window.
  const frame = p.layer().all(night[1]);
  const pane = p.layer().blob([[40, 6], [128, 3], [218, 6], [230, 24], [238, 46], [128, 50], [20, 46], [29, 24]], ink);
  frame.each((c, x, y) => (pane.has(x, y) ? null : c)); frame.px = frame.px.map((c, i) => (pane.px[i] ? null : c));
  p.put(frame, 0, 0, { only: (x, y) => y < 60 });
  for (let y = 0; y < 60; y++) for (let x = 0; x < w; x++) if (!pane.has(x, y) && (pane.has(x + 1, y) || pane.has(x - 1, y) || pane.has(x, y + 1) || pane.has(x, y - 1))) p.dot(x, y, y < 24 ? night[3] : ink);
  // The doors, with their handles and a strap.
  for (const flip of [false, true]) {
    const l = p.layer().poly([[-1, 30], [10, 34], [16, 60], [14, 116], [-1, 116]], night[2]).line([[10, 34], [16, 60], [14, 116]], night[4]).rect(2, 62, 9, 3, beige[2]).rect(2, 62, 9, 1, beige[4]).rect(0, 76, 12, 2, night[1]).rect(1, 84, 10, 12, night[1]).rect(1, 84, 10, 1, night[4]);
    p.put(l, 0, 0, { flip });
  }

  // The seat: a back with pleats, and the cushion.
  part(p, (l) => {
    l.blob([[20, 56], [30, 49], [70, 48], [128, 49], [186, 48], [230, 49], [240, 56], [244, 90], [128, 96], [16, 90]], seat[2]);
    l.rim(() => seat[4], () => seat[1]);
    for (let x = 32; x < 236; x += 12) l.line([[x, 55], [x + (x - 128) * 0.03, 90]], seat[1]).line([[x + 1, 55], [x + 1 + (x - 128) * 0.03, 90]], seat[3]);
  }, ink);
  part(p, (l) => { l.blob([[14, 90], [40, 86], [128, 88], [218, 86], [246, 90], [250, 104], [246, 122], [12, 122], [10, 104]], bands([seat[4], seat[3], seat[2], seat[1]], (x, y) => (y - 86) / 30, { soft: 0.5 })); for (let x = 36; x < 236; x += 17) l.line([[x, 90], [x + (x - 128) * 0.1, 116]], seat[1]); }, ink);
  // The light of a lamp going over it.
  p.each((c, x, y) => { const at = x - (y - 44) * 0.7; return y > 44 && x > 20 && x < 244 && at > 176 && at < 206 && seat.includes(c) ? mix(c, lamp, 0.28) : c; });

  // The dog: its back, its hind leg, its tail, and its head on the child's side.
  const dog = part(p, (l) => l.blob([[116, 98], [122, 82], [140, 70], [166, 65], [190, 70], [204, 84], [206, 98], [196, 106], [130, 108]], beige[3]), ink);
  dog.each((c, x, y) => (c === ink ? c : y > 97 + 2 * Math.sin(x / 4) ? beige[1] : y > 84 + 6 * Math.sin(x / 11) ? beige[2] : c)); p.put(dog);
  for (const [x, y] of [[142, 74], [152, 70], [164, 69], [176, 72], [150, 78], [168, 77], [186, 77]]) p.line([[x, y], [x + 4, y + 1]], beige[4]).line([[x + 1, y + 2], [x + 4, y + 3]], beige[2]);
  part(p, (l) => l.blob([[172, 100], [174, 86], [186, 80], [197, 86], [200, 99], [192, 107], [174, 108]], beige[3]).each((c, x, y) => (y > 100 ? beige[2] : y < 86 ? beige[4] : c)), ink);
  part(p, (l) => l.line([[178, 107], [160, 108]], beige[3], 7).rect(156, 105, 3, 1, beige[5]), ink);
  part(p, (l) => l.curve([[200, 102], [214, 104], [222, 98], [226, 90]], beige[3], [8, 8, 6, 2]).each((c, x, y) => (y > 104 ? beige[2] : y < 95 ? beige[5] : c)), ink);

  // The child, knees up, in a red jumper and a hat. The light comes from below, out of the game.
  const skin = ['#6f6152', '#a08d6e', '#c5c188', '#e0eda2'];
  part(p, (l) => l.blob([[34, 118], [34, 92], [40, 76], [54, 67], [78, 67], [92, 76], [97, 92], [97, 118]], red[2]).each((c, x, y) => (Math.hypot(x - 66, (y - 82) * 1.1) < 19 ? red[4] : Math.hypot(x - 66, (y - 82) * 1.1) < 25 ? red[3] : c)), ink);
  part(p, (l) => l.rect(60, 60, 12, 9, skin[2]).rect(54, 66, 24, 5, red[4]).rect(54, 66, 24, 1, red[5]), ink);
  part(p, (l) => {
    l.oval(66, 47, 15, 15, '#2b2238').oval(66, 48, 12, 13, skin[2]);
    l.each((c, x, y) => (c !== skin[2] ? c : y > 54 && Math.abs(x - 66) < 9 ? skin[3] : y < 44 ? skin[1] : c));
    l.poly([[53, 36], [79, 36], [78, 44], [72, 41], [64, 43], [58, 40], [54, 45]], '#2b2238').oval(52, 50, 2, 3, skin[1]).oval(80, 50, 2, 3, skin[1]);
  }, ink);
  for (const x of [59, 72]) p.oval(x, 48, 5, 4, ink).oval(x, 48, 4, 3, '#e9f7b4').rect(x - 1, 49, 2, 2, ink).rect(x - 3, 46, 2, 1, '#ffffff');
  p.rect(64, 47, 4, 1, ink).rect(64, 53, 3, 1, skin[1]).rect(62, 57, 7, 1, ink).rect(66, 58, 3, 2, red[5]);
  part(p, (l) => { l.blob([[50, 40], [51, 27], [60, 20], [72, 20], [81, 27], [82, 40]], glow[3]).each((c, x, y) => (x < 60 ? glow[4] : x > 76 ? glow[2] : c)); for (let x = 54; x < 80; x += 5) l.line([[x, 26], [x, 35]], glow[2]); l.rect(49, 34, 34, 7, beige[3]).rect(49, 34, 34, 1, beige[5]); for (let x = 51; x < 83; x += 3) l.rect(x, 35, 1, 6, beige[2]); }, ink);
  part(p, (l) => l.oval(66, 17, 5, 5, beige[4]).each((c, x, y) => (y > 19 ? beige[2] : x < 65 && y < 17 ? beige[6] : c)), ink);
  // Knees with a rug over them, sleeves, and the game from behind with its light spilling out.
  part(p, (l) => { l.blob([[22, 118], [28, 100], [44, 92], [60, 98], [66, 104], [74, 98], [90, 92], [104, 101], [110, 118]], night[4]); l.each((c, x, y) => (x % 11 < 2 && y % 9 < 2 ? red[4] : x % 11 < 2 || y % 9 < 2 ? night[5] : x > 92 ? night[3] : c)); }, ink);
  part(p, (l) => l.curve([[39, 80], [33, 92], [46, 93]], red[3], 9).each((c, x) => (x < 34 ? red[2] : c)), ink);
  part(p, (l) => l.curve([[93, 80], [99, 92], [86, 93]], red[2], 9), ink);
  part(p, (l) => { l.poly([[47, 80], [85, 80], [87, 83], [87, 99], [84, 102], [48, 102], [45, 99], [45, 83]], beige[2]).rim(() => glow[6], () => beige[1]); l.rect(54, 85, 24, 12, beige[1]).rect(57, 87, 18, 10, seat[3]).rect(57, 87, 18, 1, seat[5]).rect(61, 90, 10, 4, red[3]); }, ink);
  p.rect(47, 78, 38, 2, '#e9f7b4');
  for (const [x, f] of [[43, 0], [83, 1]]) part(p, (l) => { l.oval(x + 3, 91, 4, 5, skin[2]); for (const y of [88, 91, 94]) l.rect(x + (f ? -1 : 3), y, 5, 1, skin[1]); }, ink);
  // The dog's head and paw, on a corner of the rug.
  part(p, (l) => l.line([[132, 107], [108, 108]], beige[3], 7), ink);
  part(p, (l) => l.blob([[102, 97], [108, 92], [116, 90], [122, 82], [134, 80], [142, 88], [142, 99], [132, 105], [112, 105], [103, 103]], beige[4]).each((c, x, y) => (y > 101 ? beige[2] : x > 134 ? beige[3] : c)).rim((c, x) => (x < 123 ? glow[5] : beige[5])), ink);
  part(p, (l) => l.blob([[132, 80], [140, 79], [147, 88], [146, 102], [139, 104], [134, 94]], beige[1]).line([[135, 84], [139, 100]], beige[2]), ink);
  p.rect(101, 95, 5, 4, ink).rect(102, 95, 2, 1, beige[5]).line([[106, 101], [118, 101]], ink).curve([[119, 91], [122, 93], [126, 91]], ink);
  return p;
};
