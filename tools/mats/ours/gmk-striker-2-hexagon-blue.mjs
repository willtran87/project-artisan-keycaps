// Our own: the moment the ball arrives, from the one place nobody else is standing.
import { Pic, bands, hash, mix, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A football hitting a net of hexagons at night, seen from behind the goal, with the keeper beaten.';

const blue = shades('#1f3a66'), sky = ['#12182b', '#17223d', '#1c2f54'], grass = ['#24497a', '#2f5288', '#3a639b'], coal = '#2b2f40', ink = '#0e1424', white = '#f3f5f8', pale = '#b9c7dc', mid = '#7f97bb', red = shades('#d24a4a'), amber = '#e9b44f', lamp = '#fff3c9', skin = '#d9a37e';
const SQ = Math.sqrt(3);

export default (w, h) => {
  const p = new Pic(w, h, bands(sky, (x, y) => y / 40, { soft: 0.6 }));
  // The stand: rows of heads, a few of them waving something.
  p.poly([[0, 20], [90, 27], [170, 27], [260, 20], [260, 56], [0, 56]], coal);
  for (let j = 0; j < 8; j++) for (let x = (j % 2) * 2; x < w; x += 4) { const y = Math.round(22 + j * 4 + 5 * (1 - ((x - 130) / 130) ** 2)); if (y > 54) continue; const t = hash(x, j, 5, 5); p.rect(x, y, 2, 2, t < 0.12 ? white : t < 0.2 ? red[4] : t < 0.6 ? grass[0] : blue[4]).rect(x, y + 2, 3, 1, blue[2]); }
  p.line([[0, 19], [90, 26], [170, 26], [260, 19]], mid).rect(0, 52, w, 5, blue[2]).rect(0, 52, w, 1, mid);
  for (let x = 6; x < w; x += 26) p.rect(x, 53, 18, 3, x % 52 === 6 ? pale : grass[2]).rect(x + 3, 54, 12, 1, blue[2]);
  // Floodlights in the corners.
  for (const [x, s] of [[26, 1], [234, -1]]) {
    p.each((c, a, b) => { const d = Math.hypot(a - x, (b - 8) * 1.3) + ((a + b) % 2 ? 1.5 : -1.5); return b < 34 && d < 17 ? mix(c, lamp, 0.34) : b < 34 && d < 30 ? mix(c, lamp, 0.14) : c; });
    part(p, (l) => { l.rect(x - 1, 14, 2, 12, mid).rect(x - 11, 2, 22, 12, coal); for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++) l.rect(x - 10 + i * 4 + (s > 0 ? 0 : 1), 3 + j * 4, 3, 3, i + j === 5 ? pale : lamp); }, ink);
  }
  // The pitch, mown in stripes that all run to one point.
  for (let y = 57; y < h; y++) for (let x = 0; x < w; x++) p.dot(x, y, Math.floor((x - 130) / ((y - 40) * 0.62) + 40.5) % 2 ? grass[0] : grass[1]);
  p.rect(0, 57, w, 1, pale);
  const flat = (r0, ry, cy) => p.ring(130, cy, r0, ry, pale); flat(30, 3, 62); p.line([[52, 74], [208, 74]], pale).line([[52, 74], [18, 104]], pale).line([[208, 74], [242, 104]], pale);
  p.rect(0, 104, w, 2, white);

  // The one who kicked it, arms up already, and two who are only running.
  const small = (x, y, shirt, arms) => part(p, (l) => { l.line([[x - 1, y - 7], [x - 3, y]], white, 2).line([[x + 1, y - 7], [x + 3, y - 1]], white, 2).rect(x - 3, y - 9, 6, 3, white).rect(x - 3, y - 17, 6, 8, shirt).oval(x, y - 20, 2, 2.4, skin).rect(x - 2, y - 23, 5, 2, ink); for (const [a, b] of arms) l.line([[x + Math.sign(a) * 2, y - 15], [x + a, y - 15 + b]], skin, 2); }, ink);
  small(150, 85, grass[2], [[-8, -8], [8, -9]]); small(106, 77, red[4], [[-6, 3], [6, -2]]); small(214, 92, grass[2], [[-7, -7], [6, 2]]);

  // The frame of the goal, seen from inside it.
  part(p, (l) => l.rect(28, 17, 5, 89, pale).rect(28, 17, 2, 89, white).rect(228, 17, 5, 89, pale).rect(228, 17, 2, 89, white).rect(28, 16, 205, 5, pale).rect(28, 16, 205, 3, white), ink);

  // The keeper read it perfectly, only the other way round.
  p.oval(88, 107, 42, 3, blue[1]);
  part(p, (l) => l.line([[104, 88], [118, 80], [130, 70]], skin, [8, 7, 6]).line([[122, 76], [131, 69]], white, 7).line([[130, 70], [135, 65]], red[4], 6), ink);
  part(p, (l) => l.line([[104, 90], [122, 95], [138, 97]], skin, [9, 7, 6]).line([[125, 96], [138, 97]], white, 7).line([[138, 97], [145, 96]], red[4], 6), ink);
  part(p, (l) => l.line([[76, 78], [62, 70], [50, 60]], amber, [8, 7, 6]), ink);
  part(p, (l) => l.line([[94, 86], [108, 91]], blue[2], 14).line([[74, 80], [94, 87]], amber, [14, 13]).line([[74, 85], [96, 92]], '#b98534', 3), ink);
  part(p, (l) => l.line([[76, 84], [62, 84], [46, 78]], amber, [8, 7, 6]), ink);
  part(p, (l) => l.oval(47, 57, 4, 4.4, white).oval(43, 77, 4, 4.4, white).rect(44, 55, 2, 3, red[4]).rect(40, 75, 2, 3, red[4]), ink);
  part(p, (l) => l.oval(64, 76, 5, 5.4, skin).blob([[60, 72], [65, 69], [71, 72], [71, 80], [66, 82], [65, 76]], ink), ink);

  // The ball, with the air it has come through.
  const bx = 189, by = 50, R = 20;
  for (const [a, b, c, d] of [[158, 80, 172, 67], [152, 78, 168, 60], [164, 86, 180, 72]]) p.line([[a, b], [c, d]], white);
  part(p, (l) => {
    l.oval(bx, by, R, R, (x, y) => { const d = Math.hypot(x - bx + 6, y - by + 7); return d < 17 ? white : d < 23 ? '#dbe3ef' : pale; });
    const at = (r, k) => [bx + r * Math.cos(k * Math.PI * 0.4 - 1.2), by + r * Math.sin(k * Math.PI * 0.4 - 1.2)], five = [0, 1, 2, 3, 4];
    l.poly(five.map((k) => at(7.5, k)), blue[3]).poly(five.map((k) => at(5, k)), blue[4]);
    for (const k of five) l.line([at(7, k), at(13.5, k)], blue[2]).line([at(17.5, k + 0.18), at(17.5, k + 0.82)], blue[3]).poly([at(13, k), at(17.5, k - 0.2), at(R + 2, k - 0.2), at(R + 2, k + 0.2), at(17.5, k + 0.2)], blue[3]);
    l.each((c, x, y) => (Math.hypot(x - bx, y - by) <= R + 0.3 ? c : blue[3])); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (Math.hypot(x - bx, y - by) > R + 0.3) l.px[y * w + x] = null;
  }, ink);

  // The net: hexagons as wide as a hand, and the ball pushes them apart. It hangs nearer to us than all the rest.
  const S = 11, net = p.layer(), inside = (x, y) => y > 20 && x > (y < 107 ? 33 : 27) && x < (y < 107 ? 227 : 233);
  const push = ([x, y]) => { const dx = x - bx, dy = y - by, d = Math.hypot(dx, dy), g = 1 + 0.75 * Math.exp(-((d / 17) ** 2)); return [bx + dx * g, by + dy * g]; };
  for (let j = -1; j < 9; j++) for (let i = -1; i < 16; i++) { const cx = bx + (i - 9 + (j % 2 ? 0.5 : 0)) * SQ * S, cy = by + (j - 2) * 1.5 * S, c = [0, 1, 2, 3].map((k) => push([cx + S * Math.sin((k * Math.PI) / 3), cy - S * Math.cos((k * Math.PI) / 3)])); net.line(c, pale); }
  p.put(net.each((c, x, y) => (Math.hypot(x - bx, y - by) < R + 1 ? blue[5] : Math.hypot(x - bx, y - by) < 34 ? white : y < 57 ? mid : c)), 0, 0, { only: inside });
  return p;
};
