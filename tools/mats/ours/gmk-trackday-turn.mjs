// Our own: the last corner of an evening practice, from straight above.
import { Pic, hash, mix, shades, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'Three racing cars going round a hairpin under floodlights at night, seen from straight above.';

const ink = '#131a30', navy = shades('#2f3d66'), sky = shades('#6e83cd'), red = shades('#d13139'), white = '#e9e9ee', tar = ['#1d2540', '#262f4e', '#2f3a5e', '#3d4970'], grass = ['#1f3354', '#264062', '#2d4c70'], sand = '#8d9bc4', gold = '#f3dc8c';

const LINE = [[290, 22], [240, 24], [190, 20], [138, 22], [92, 20], [56, 30], [38, 56], [52, 84], [88, 96], [134, 90], [178, 92], [220, 98], [290, 96]];

/** A car from above, pointing along `a`. Every point is given as [along, across] from its middle. */
function car(p, x, y, a, tone, stripe) {
  const k = Math.cos(a), s = Math.sin(a), at = (pts) => pts.map(([u, v]) => [x + (u * k - v * s) * 1.22, y + (u * s + v * k) * 1.22]), box = (u0, u1, v) => at([[u0, -v], [u1, -v], [u1, v], [u0, v]]);
  part(p, (l) => { for (const u of [-9, 8]) for (const v of [-6.6, 6.6]) l.poly(at([[u - 3, v - 1.6], [u + 3, v - 1.6], [u + 3, v + 1.6], [u - 3, v + 1.6]]), ink); }, null);
  part(p, (l) => {
    const shell = at(smooth([[15, -3.4], [15, 3.4], [12, 6], [3, 5.2], [-7, 6.8], [-14, 6.4], [-14, -6.4], [-7, -6.8], [3, -5.2], [12, -6]], true));
    l.poly(shell, tone[4]).poly(box(5, 15, 1.6), stripe).poly(box(-14, -9, 1.6), stripe);
    l.poly(box(-9, 5, 4.4), ink).poly(at([[4, -3.4], [1, -2.6], [1, 2.6], [4, 3.4]]), sky[5]).poly(box(-7, 0, 3), tone[5]).poly(box(-7, 0, 1), stripe);
    l.rim((c) => (c === tone[4] ? tone[6] : c), (c) => (c === tone[4] ? tone[2] : c));
  }, ink);
  part(p, (l) => l.poly(box(-17, -14, 7), tone[3]).rim(() => tone[5], null), ink);
  for (const v of [-4, 4]) p.poly(at([[12.6, v - 1], [14.4, v - 1], [14.4, v + 1], [12.6, v + 1]]), gold);
}

export default (w, h) => {
  const p = new Pic(w, h, (x, y) => (Math.floor((x + y * 0.6) / 17) % 2 ? grass[1] : grass[0])), line = smooth(LINE, false, 12);
  // How far every dot is from the middle of the road, and how far along that is.
  const near = new Float32Array(w * h).fill(99), along = new Float32Array(w * h), side = new Int8Array(w * h);
  const long = [0]; for (let i = 1; i < line.length; i++) long.push(long[i - 1] + Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]));
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) for (let i = 1; i < line.length; i++) { const [ax, ay] = line[i - 1], [bx, by] = line[i], dx = bx - ax, dy = by - ay, t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy))), d = Math.hypot(x - ax - dx * t, y - ay - dy * t), k = y * w + x; if (d < near[k]) { near[k] = d; along[k] = long[i - 1] + t * (long[i] - long[i - 1]); side[k] = dx * (y - ay) - dy * (x - ax) > 0 ? -1 : 1; } }
  const at = (x, y) => y * w + x, mid = long[Math.round(line.length * 0.5)];

  // Gravel on the outside of the bend, raked, with the tyres behind it.
  p.all((x, y) => { const k = at(x, y), t = Math.abs(along[k] - mid); return side[k] < 0 && near[k] > 16 && near[k] < 42 - Math.max(0, t - 40) * 0.36 ? (Math.floor(near[k]) % 5 === 0 ? sky[2] : sand) : null; });
  // Road, white edge, kerbs.
  p.all((x, y) => { const k = at(x, y), d = near[k], t = along[k], bend = Math.abs(t - mid); if (d > 19) return null; if (d > 15.5) { const kerb = side[k] > 0 ? bend < 62 : (t > mid + 34 && t < mid + 150) || (t < mid - 44 && t > mid - 130); return kerb ? (Math.floor(t / 6) % 2 ? red[4] : white) : null; } if (d > 14.2) return white; return d > 12 ? tar[2] : d < 6 ? tar[1] : tar[2]; });
  // Rubber: the way everybody takes it, and one who did not.
  p.all((x, y) => { const k = at(x, y), t = along[k] - mid, off = side[k] * near[k], best = 9 * Math.exp(-((t / 46) ** 2)) - 6 * Math.exp(-(((Math.abs(t) - 110) / 50) ** 2)); return near[k] < 13 && Math.abs(Math.abs(off - best) - 3) < 1 ? tar[0] : null; });
  p.curve([[104, 14], [70, 14], [44, 18], [22, 34], [12, 50]], tar[0], 2).curve([[104, 20], [72, 20], [48, 25], [28, 40], [18, 54]], tar[0], 2);

  // Tyre wall, in bundles of red and white, round the far end.
  for (let i = 0; i < 17; i++) { const a = 2.02 + i * 0.139, x = 57 + 56 * Math.cos(a) * 0.98, y = 57 - 56 * Math.sin(a); if (x > -4 && y > -4 && y < h + 4) part(p, (l) => l.oval(x, y, 4, 4, i % 2 ? red[4] : white).oval(x, y, 1.6, 1.6, ink).line([[x - 3, y - 1], [x - 1, y - 3]], i % 2 ? red[6] : '#ffffff'), ink); }

  // The floodlights, and the grass they catch.
  const LAMPS = [[70, 57], [111, 69], [206, 70], [257, 68]];
  for (const [n, m, c] of [[13, 11, grass[2]], [8, 7, '#3f6382']]) for (const [x, y] of LAMPS) p.oval(x, y, n, m, (u, v) => (side[at(u, v)] > 0 && near[at(u, v)] > 19 ? c : null));
  // Inside the bend: a marshals' hut, a stand of people, a lorry and some trees.
  part(p, (l) => { l.rect(122, 46, 78, 22, navy[4]).rect(122, 46, 78, 1, navy[6]); for (let r = 0; r < 4; r++) for (let x = 125; x < 197; x += 4) { const c = hash(x, r, 5, 5); l.rect(122, 51 + r * 5, 78, 1, navy[2]); if (c > 0.18) l.rect(x, 47 + r * 5, 3, 3, [red[4], white, sky[4], sky[5], navy[2], gold][Math.floor(c * 5.9)]).rect(x + 1, 48 + r * 5, 1, 1, '#e0b090'); } }, ink);
  part(p, (l) => l.rect(212, 46, 32, 14, white).rect(212, 46, 32, 2, '#ffffff').rect(212, 58, 32, 2, sand).rect(222, 46, 3, 14, red[4]).rect(228, 46, 3, 14, red[4]).rect(246, 48, 8, 10, red[4]).rect(249, 49, 3, 8, ink).rect(250, 50, 1, 6, sky[5]), ink);
  part(p, (l) => l.rect(84, 50, 16, 14, red[3]).rect(84, 50, 16, 7, red[5]).rect(84, 56, 16, 1, red[2]), ink); part(p, (l) => l.poly([[104, 52], [114, 49], [115, 56], [105, 59]], gold), ink); p.line([[101, 48], [105, 61]], white);
  for (const [x, y] of [[228, 68], [238, 70], [246, 66], [150, 73], [162, 74]]) part(p, (l) => l.oval(x, y, 3.4, 3.4, '#35607a').oval(x - 1, y - 1, 1.6, 1.6, '#4c7f92'), ink);

  for (const [x, y] of LAMPS) part(p, (l) => l.rect(x - 3, y - 2, 7, 4, white).rect(x - 3, y, 7, 1, gold).rect(x - 1, y + 2, 3, 3, navy[5]), ink);

  // The start line, and the lights of each car going before it.
  for (let y = 7; y < 37; y += 3) for (let i = 0; i < 2; i++) p.rect(214 + i * 3, y, 3, 3, (Math.floor(y / 3) + i) % 2 ? white : ink);
  const lamps = (x, y, a) => { const k = Math.cos(a), s = Math.sin(a), q = ([u, v]) => [x + u * k - v * s, y + u * s + v * k]; p.poly([[18, -5], [54, -13], [54, 13], [18, 5]].map(q), (u, v) => { const d = Math.hypot(u - x, v - y); return near[at(u, v)] < 14 ? mix(p.get(u, v), gold, d < 36 ? 0.36 : 0.18) : null; }); };
  const cars = [[176, 25, Math.PI, red, white], [46, 40, 2.034, shades('#c9d0e6'), red[4]], [116, 88, 0, sky, white]];
  for (const [x, y, a] of cars) lamps(x, y, a);
  for (const c of cars) car(p, ...c);
  return p;
};
