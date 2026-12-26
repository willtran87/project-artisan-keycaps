// Our own: five vending machines on a wet back street at night, one of which sells keycaps.
import { Pic, hash, mix } from '../kit.mjs';
import { keycap, part } from '../bits.mjs';

export const shows = 'Five bright vending machines on a wet street at night, and somebody who cannot choose, with a dog.';

const ink = '#08080a', night = ['#131313', '#1c1d22', '#282a31', '#3b3e48', '#5a5e6b', '#8b909c'], white = ['#9a9da3', '#c4c6c8', '#e8e8e6', '#ffffff'], red = ['#7c1230', '#b81a3c', '#f72c49', '#ff7d83'], blue = ['#0f3f74', '#1866a8', '#2390dc', '#7cc6f2'], green = ['#3f5a12', '#668a18', '#93c01f', '#c9e270'], yellow = '#ffd75e';
const { floor, round, sin } = Math;

/** A machine: its case, a lit window with three shelves, a button under each thing, and the slot below. `thing` draws what it sells. */
function machine(p, x, y, wide, tone, glow, thing) {
  const foot = 93;
  part(p, (l) => l.rect(x, y, wide, foot - y, tone[2]).rect(x, y, wide, 2, tone[3]).rect(x, y, 2, foot - y, tone[3]).rect(x + wide - 4, y + 2, 4, foot - y - 2, tone[1]).rect(x, foot - 4, wide, 4, tone[0]), ink);
  // A light box on top, with a pattern where the name would be.
  p.rect(x + 3, y + 3, wide - 8, 6, tone === white ? red[2] : white[3]); for (let i = 0; i < (wide - 14) / 5; i++) p.rect(x + 6 + i * 5, y + 5, 3, 2, tone === white ? white[3] : tone[2]);
  part(p, (l) => l.rect(x + 3, y + 12, wide - 8, 34, glow), tone[0]);
  for (let j = 0; j < 3; j++) {
    for (let i = 0; i * 6 + 5 <= wide - 8; i++) { thing(p, x + 4 + i * 6, y + 13 + j * 11, i + j * 5); p.rect(x + 4 + i * 6, y + 21 + j * 11, 4, 1, hash(i, j, x, 3) > 0.8 ? red[2] : blue[2]); }
    p.rect(x + 3, y + 22 + j * 11, wide - 8, 1, tone[0]);
  }
  // Coins, notes, and where it falls out.
  p.rect(x + wide - 14, y + 48, 8, 9, tone[0]).rect(x + wide - 12, y + 49, 4, 1, white[3]).rect(x + wide - 12, y + 52, 4, 1, yellow).rect(x + wide - 12, y + 55, 2, 1, green[3]);
  part(p, (l) => l.rect(x + 4, y + 51, wide - 21, 7, night[1]).rect(x + 4, y + 51, wide - 21, 2, night[3]), tone[0]);
}
const can = (a) => (p, x, y, n) => { const c = a[n % a.length]; p.rect(x, y + 1, 4, 7, c[2]).rect(x, y + 1, 1, 7, c[3]).rect(x + 3, y + 1, 1, 7, c[1]).rect(x + 1, y + 3, 2, 2, c === white ? red[2] : white[3]).rect(x, y + 1, 4, 1, white[0]); };
const bottle = (a) => (p, x, y, n) => { const c = a[n % a.length]; p.rect(x + 1, y - 0, 2, 2, white[1]).rect(x, y + 2, 4, 6, c[2]).rect(x + 3, y + 2, 1, 6, c[1]).rect(x, y + 4, 4, 2, white[3]); };
const cap = (a) => (p, x, y, n) => { const c = a[n % a.length]; p.rect(x, y + 3, 5, 5, c[1]).rect(x + 1, y + 3, 3, 3, c[3]).rect(x + 1, y + 4, 3, 2, c[2]); };

export default (w, h) => {
  const p = new Pic(w, h, night[0]);
  // Houses behind, with a few people still up, and the wires.
  for (const [x, y, n] of [[-4, 16, 40], [36, 6, 34], [70, 20, 44], [114, 10, 38], [152, 22, 30], [182, 4, 42], [224, 14, 40]]) {
    p.rect(x, y, n, 90, night[1]).rect(x, y, n, 1, night[3]).rect(x + n - 1, y, 1, 90, night[0]);
    for (let j = y + 4; j < 60; j += 8) for (let i = x + 4; i < x + n - 6; i += 9) { const t = hash(i, j, 4, 4); p.rect(i, j, 5, 4, t > 0.93 ? yellow : t > 0.86 ? green[3] : t > 0.8 ? red[3] : t > 0.72 ? blue[3] : night[2]).rect(i + 2, j, 1, 4, night[1]); }
  }
  for (const [a, b, s] of [[3, 9, 7], [8, 5, 9], [13, 12, 6]]) p.curve([[-2, a], [w / 4, a + s], [w / 2, (a + b) / 2], [w * 0.75, b + s], [w + 2, b]], ink);
  p.rect(0, 84, w, 10, night[2]).rect(0, 84, w, 1, night[3]);
  // The light they give the wall and the ground.
  for (let y = 60; y < 94; y++) for (let x = 0; x < w; x++) if (y > 84 && y < 93) p.dot(x, y, night[(x + y) % 2 ? 2 : 3]);

  machine(p, 8, 27, 42, red, '#ffe3de', can([red, white, blue, green, white]));
  machine(p, 53, 22, 42, white, white[3], bottle([green, blue, green, red]));
  machine(p, 110, 27, 42, blue, '#dff1fa', can([white, blue, red, blue]));
  machine(p, 155, 24, 40, green, '#ffffff', bottle([red, green, white, blue, green]));
  machine(p, 198, 27, 42, white, night[1], cap([red, blue, green, white]));

  // A bin for the empties, and the lights at the crossing.
  part(p, (l) => l.rect(98, 74, 9, 19, blue[1]).rect(98, 74, 2, 19, blue[2]).rect(98, 74, 9, 3, blue[3]).oval(102, 80, 2, 2, ink), ink);
  part(p, (l) => l.rect(250, 10, 3, 83, night[4]).rect(250, 10, 1, 83, night[5]).rect(244, 18, 15, 34, night[2]).rect(244, 18, 15, 1, night[4]), ink);
  p.rect(246, 20, 11, 14, red[0]).rect(246, 36, 11, 14, night[1]);
  p.rect(250, 22, 3, 3, red[3]).rect(249, 26, 5, 5, red[2]).rect(250, 31, 1, 2, red[2]).rect(252, 31, 1, 2, red[2]);
  p.rect(250, 38, 3, 3, green[0]).rect(250, 42, 3, 4, green[0]).rect(248, 46, 3, 2, green[0]).rect(253, 45, 2, 3, green[0]);

  // The wet street: the machines again as plain shapes, upside down, darker and shaken.
  const shine = (x) => { for (const [a, n, tone] of [[8, 42, red], [53, 42, white], [110, 42, blue], [155, 40, green], [198, 42, white]]) if (x >= a - 1 && x <= a + n) return x < a || x === a + n ? null : [tone, x < a + 3 ? 'side' : x > a + n - 5 ? 'dark' : 'front']; return null; };
  for (let y = 93; y < h; y++) for (let x = 0; x < w; x++) {
    const far = y - 93, it = shine(x + round(1.7 * sin(y * 1.7) + 1.3 * sin(y * 0.6 + x / 30))), pane = far > 7 && far < 18 && it?.[1] === 'front', gap = (y + 1) % 4 === 0 && hash(floor(x / 11), y, 1, 1) > 0.35;
    p.dot(x, y, far === 0 ? night[4] : gap || !it ? night[(y + floor(x / 40)) % 5 ? 0 : 1] : pane ? (it[0] === white && x > 190 ? night[1] : mix(it[0][3], night[0], far > 12 ? 0.62 : 0.5)) : mix(it[0][2], night[0], far > 4 || it[1] === 'dark' ? 0.66 : 0.5));
  }

  // Somebody who has been here for a while. The coins are ready.
  part(p, (l) => l.rect(64, 94, 5, 12, night[1]).rect(72, 94, 5, 12, night[1]).rect(62, 105, 7, 3, white[1]).rect(72, 105, 7, 3, white[1]), ink);
  part(p, (l) => l.blob([[58, 66], [63, 60], [78, 60], [83, 66], [84, 84], [85, 97], [57, 97], [57, 84]], (x) => (x < 63 ? night[4] : x > 78 ? night[2] : night[3])).rect(70, 80, 1, 17, night[1]).rect(62, 80, 17, 2, night[2]), ink);
  part(p, (l) => l.line([[59, 68], [54, 78], [56, 87]], night[4], [6, 5]).oval(56, 89, 2, 2, '#e9b793').line([[81, 68], [89, 62], [81, 52]], night[2], [6, 5]).oval(80, 50, 3, 2.4, '#e9b793'), ink);
  part(p, (l) => l.rect(67, 55, 7, 6, '#b56a30').oval(70, 48, 8, 8, night[1]).rect(63, 45, 3, 5, night[3]).rect(61, 48, 1, 4, '#e9b793'), ink);
  part(p, (l) => l.poly([[62, 60], [78, 60], [80, 65], [60, 65]], red[2]).rect(74, 64, 4, 12, red[2]).rect(74, 74, 4, 2, red[3]).rect(62, 60, 14, 1, red[3]), ink);
  // The dog has chosen.
  part(p, (l) => l.curve([[104, 104], [113, 102], [116, 95], [111, 89]], '#e0964e', [6, 5]).oval(110, 90, 2, 2, white[2]).blob([[90, 107], [90, 94], [95, 87], [103, 89], [108, 98], [108, 107]], '#e0964e').blob([[91, 107], [91, 96], [95, 92], [98, 98], [97, 107]], white[2]), ink);
  part(p, (l) => l.poly([[88, 80], [88, 72], [93, 77]], '#b56a30').poly([[104, 80], [104, 72], [99, 77]], '#b56a30').oval(96, 82, 8, 6.4, '#e0964e').oval(96, 85, 5, 3.4, white[2]), ink);
  p.rect(92, 80, 1, 2, ink).rect(99, 80, 1, 2, ink).rect(95, 83, 2, 1, ink).dot(95, 84, ink).line([[94, 86], [97, 86]], ink).rect(96, 87, 2, 2, red[3]).rect(91, 90, 11, 2, blue[2]);
  // What fell out of the last machine, and rolled.
  keycap(p, 214, 98, 13, [...Array(2).fill(red[0]), red[0], red[1], red[2], red[3]], ink);
  return p;
};
