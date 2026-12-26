// Our own: the page that was not found, and somebody looking for it in the wrong place.
import { Pic, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A clerk on a ladder looks into an empty drawer while the missing page tiptoes off down the hall.';

const cream = '#ebe5d9', white = '#f8f4ea', ink = '#2a2927', dark = '#4a4846', deep = '#64615d', mid = '#86827c', grey = '#9f9b94', soft = '#b5b1aa', light = '#cfc9be', lamp = '#f6dc9a', rust = shades('#b5694a');
// What a drawer looks like by how far it is from the lamp: face, top edge, foot, gap.
const TONES = [[cream, white, light, mid], [light, cream, soft, deep], [soft, light, grey, dark], [grey, soft, mid, dark]];
const LX = 98, LY = 33;

export default (w, h) => {
  const p = new Pic(w, h, dark);
  const far = (x, y) => { const d = Math.hypot((x - LX) / 1.25, y - LY); return d < 27 ? 0 : d < 50 ? 1 : d < 84 ? 2 : 3; };
  const drawer = (x, y, a = 16, b = 10) => {
    const [face, top, foot, gap] = TONES[far(x + a / 2, y + b / 2)];
    p.rect(x, y, a, b, gap).rect(x + 1, y + 1, a - 2, b - 2, face).rect(x + 1, y + 1, a - 2, 1, top).rect(x + 1, y + b - 2, a - 2, 1, foot);
    p.rect(x + 5, y + 3, 6, 2, gap === dark ? light : white).rect(x + 6, y + 6, 4, 1, dark);
  };
  // The wall of drawers.
  for (const [x0, n] of [[-6, 4], [62, 4], [130, 2]]) {
    for (let j = 0; j < 8; j++) for (let i = 0; i < n; i++) drawer(x0 + i * 16, 8 + j * 10);
    const x1 = x0 + n * 16; for (let y = 0; y < 92; y++) { const [f, t, s, g] = TONES[far(x1 + 2, y)]; p.dot(x1, y, t).rect(x1 + 1, y, 2, 1, f).dot(x1 + 3, y, s); }
  }
  for (let x = 0; x < 166; x++) { const [f, t, s] = TONES[far(x, 4)]; p.dot(x, 0, s).dot(x, 1, t).rect(x, 2, 1, 3, f).dot(x, 5, s).dot(x, 6, dark).dot(x, 7, dark); const [a, b, c] = TONES[far(x, 90)]; p.dot(x, 88, b).rect(x, 89, 1, 3, a).dot(x, 92, c); }

  // The hall on the right, with daylight at its end.
  const vx = 214, vy = 52;
  const hall = (x, y) => { const t = (x < vx ? vx - 13 - x : x - vx - 13) / 34, top = 36 - t * 40, foot = 72 + t * 26; return { t, top, foot }; };
  for (let x = 166; x < w; x++) {
    const { t, top, foot } = hall(x);
    if (t < 0) { p.rect(x, 0, 1, 36, mid).rect(x, 36, 1, 36, cream).rect(x, 72, 1, 43, soft); continue; }
    const tone = t < 0.25 ? [light, cream, soft, grey] : t < 0.6 ? [soft, light, grey, deep] : [grey, soft, mid, dark];
    for (let y = 0; y < h; y++) { const k = (y - top) / (foot - top), row = k * 8, f = row % 1; p.dot(x, y, k < 0 ? deep : k > 1 ? soft : f < 0.14 ? tone[3] : f < 0.26 ? tone[1] : tone[0]); }
    const u = 1 - 1 / (1 + t * 1.6), cell = Math.floor(u * 12); if (Math.floor((1 - 1 / (1 + (t - 1 / 34) * 1.6)) * 12) !== cell) for (let y = Math.ceil(top); y < foot; y++) p.dot(x, y, tone[3]);
  }
  p.rect(166, 0, 4, 93, soft).rect(166, 0, 1, 93, cream).rect(169, 0, 1, 93, dark);
  // Its end: a tall window, and its light on the floor.
  p.rect(201, 36, 26, 36, light).rect(204, 40, 20, 28, white).rect(213, 40, 2, 28, soft).rect(204, 52, 20, 1, soft).rect(201, 71, 26, 1, mid).rect(208, 0, 12, 1, cream);
  p.poly([[203, 73], [225, 73], [246, 115], [182, 115]], (x, y) => (y < 88 || (x + y) % 2 ? light : null));
  for (const [y, r] of [[6, 9], [18, 6], [27, 4]]) p.rect(214 - r, y, r * 2, Math.max(1, Math.round(r / 3)), white).rect(214 - r, y + Math.max(1, Math.round(r / 3)), r * 2, 1, mid);

  // The floor in front of the drawers, in boards.
  for (let y = 93; y < h; y++) for (let x = 0; x < 166; x++) { const near = Math.hypot((x - LX) / 1.5, (y - 104) * 1.6) + ((x + y) % 2) * 3, row = Math.floor((y - 93) / 5.5), seam = (y - 93) % 5.5 < 1 || (x + row * 23) % 46 === 0; p.dot(x, y, near < 34 ? (seam ? grey : light) : near < 58 ? (seam ? mid : soft) : seam ? deep : grey); }
  p.rect(166, 93, 1, 22, mid);

  // The ladder, on its rail.
  p.rect(0, 9, 166, 1, dark).rect(60, 106, 40, 3, mid);
  part(p, (l) => { l.line([[70, 4], [65, 107]], rust[4], 2).line([[91, 4], [95, 107]], rust[4], 2); for (let y = 14; y < 104; y += 9) l.rect(Math.round(70 - y / 21), y, Math.round(21 + y / 11.5), 2, rust[5]); l.line([[71, 4], [66, 107]], rust[3]).line([[92, 4], [96, 107]], rust[3]); }, ink);

  // The open drawer. It holds one moth, and the moth is leaving.
  part(p, (l) => l.poly([[110, 28], [126, 28], [131, 38], [109, 38]], dark).line([[110, 28], [109, 38]], soft).line([[126, 28], [131, 38]], soft).rect(108, 38, 25, 14, cream).rect(108, 38, 25, 1, white).rect(108, 50, 25, 2, soft).rect(115, 41, 11, 3, white).rect(117, 46, 7, 2, dark), ink);
  p.stamp(116, 12, 'ii..i.i..ii\niwii.i.iiwi\niwwwiiiwwwi\n.iwswiwswi.\n..iwwiwwi..\n..iwsiswi..\n...ii.ii...', { i: ink, w: white, s: grey });
  p.dots([[119, 34], [122, 31], [120, 28], [121, 23]], white);

  // The clerk, one foot higher than the other, with a lamp.
  part(p, (l) => l.poly([[72, 56], [88, 56], [88, 68], [90, 75], [84, 75], [81, 63], [79, 72], [79, 84], [73, 84]], dark).rect(83, 74, 9, 3, ink).rect(72, 83, 9, 3, ink), ink);
  part(p, (l) => l.blob([[74, 38], [80, 35], [87, 37], [90, 46], [89, 58], [71, 58], [71, 46]], rust[3]).line([[86, 41], [98, 45], [107, 39]], rust[4], [6, 4]).rect(105, 36, 4, 4, '#e3b592').rect(72, 56, 17, 2, rust[2]).line([[75, 40], [72, 52]], rust[4], 2), ink);
  part(p, (l) => l.oval(84, 28, 6, 6.4, '#e3b592').blob([[77, 26], [80, 20], [87, 20], [90, 23], [84, 24], [81, 30], [78, 31]], soft).rect(90, 28, 2, 2, '#e3b592').ring(88, 27, 2, 2, ink).rect(80, 27, 6, 1, ink).rect(86, 32, 3, 1, ink).rect(79, 35, 9, 2, white), ink);
  p.line([[76, 41], [64, 36], [60, 30]], ink, 5).line([[76, 41], [64, 36], [60, 30]], rust[4], 3);
  part(p, (l) => l.ring(60, 24, 4, 4, dark).rect(56, 26, 9, 2, dark).rect(57, 28, 7, 8, lamp).rect(59, 30, 3, 5, white).rect(56, 36, 9, 2, dark), ink);

  // A cat who found something better to do with a drawer.
  part(p, (l) => l.rect(8, 78, 20, 12, soft).rect(8, 78, 20, 1, cream).rect(8, 88, 20, 2, mid).rect(13, 81, 9, 2, light).rect(15, 85, 6, 2, dark), ink);
  part(p, (l) => l.poly([[11, 77], [11, 67], [15, 70], [20, 70], [24, 67], [24, 77]], dark).rect(12, 77, 4, 3, dark).rect(20, 77, 4, 3, dark).line([[13, 73], [15, 73]], cream).line([[20, 73], [22, 73]], cream).rect(17, 75, 2, 1, rust[5]), ink);

  // A trolley of other pages, all present.
  part(p, (l) => { l.rect(18, 98, 34, 2, rust[4]).rect(18, 107, 34, 2, rust[3]).rect(18, 90, 2, 20, rust[3]).rect(50, 86, 2, 24, rust[3]); for (let i = 0; i < 4; i++) l.rect(21 + (i % 2), 96 - i * 2, 20, 2, i % 2 ? white : light); for (let i = 0; i < 6; i++) l.rect(23 + i * 4, 101, 3, 6, [white, light, cream][i % 3]); l.oval(20, 112, 2, 2, dark).oval(50, 112, 2, 2, dark); }, ink);

  // The missing page, on its toes, with a small case.
  p.oval(208, 111, 17, 2, mid);
  p.line([[203, 98], [199, 104], [194, 107]], ink, 3).line([[212, 98], [216, 104], [214, 110]], ink, 3).rect(213, 109, 7, 2, ink).rect(190, 105, 3, 5, ink);
  part(p, (l) => l.poly([[198, 62], [214, 60], [221, 66], [221, 98], [196, 99]], white).poly([[214, 60], [214, 67], [221, 66]], soft).each((c, x, y) => (c === white && (x < 199 || y > 96) ? light : c)), ink);
  for (const [y, n] of [[80, 14], [84, 11], [88, 15], [92, 8]]) p.rect(202, y, n, 1, grey);
  p.rect(203, 70, 2, 3, ink).rect(211, 70, 2, 3, ink).rect(206, 75, 4, 1, ink).rect(201, 74, 2, 1, rust[5]).rect(214, 74, 2, 1, rust[5]);
  p.line([[197, 78], [190, 76], [187, 70]], ink, 2).line([[222, 80], [228, 86], [230, 90]], ink, 2);
  part(p, (l) => l.ring(231, 91, 3, 2, dark).rect(223, 92, 16, 11, rust[4]).rect(223, 92, 16, 1, rust[6]).rect(226, 93, 2, 10, rust[2]).rect(234, 93, 2, 10, rust[2]), ink);
  return p;
};
