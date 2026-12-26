// Our own: a clockwork model of the planets, brass on black, wound with a crank.
import { Pic, bands, shades } from '../kit.mjs';
import { part, stars } from '../bits.mjs';

export const shows = 'A brass clockwork orrery with its gears showing, and little Mercury out in front of all the others.';

const night = '#141214', dim = '#1d1a1e', felt = '#29242a', ink = '#0a090a', brass = shades('#c08a45'), rust = shades('#d9774f'), green = shades('#3f9b6a'), sand = shades('#e0b878'), blue = shades('#2f9fc4'), grey = shades('#8d8790'), cream = '#fbf0d2';
const { PI, cos, sin } = Math;

function ball(p, cx, cy, r, tones, mark = () => 0) {
  const lit = bands(tones, (x, y) => { const u = (x - cx) / r, v = (y - cy) / r, n = Math.sqrt(Math.max(0, 1 - u * u - v * v)); return 0.1 + 0.85 * (n * 0.6 - u * 0.5 - v * 0.6) + mark(u, v, n); }, { soft: 0.4 });
  return part(p, (l) => l.oval(cx, cy, r, r, lit).dot(cx - r * 0.45, cy - r * 0.5, cream), ink);
}
/** A gear lying flat, seen from a little above: `r` across, `n` teeth, `high` its thickness. */
function gear(p, cx, cy, r, n, high, tone, turn = 0) {
  part(p, (l) => {
    const rim = (R, dy) => Array.from({ length: n * 4 }, (_, i) => { const a = turn + (i / (n * 4)) * 2 * PI, k = i % 4 < 2 ? R : R - Math.max(2, r * 0.09); return [cx + k * cos(a), cy + dy + k * 0.36 * sin(a)]; });
    for (let d = high; d > 0; d--) l.poly(rim(r, d), (x) => (((x - cx) / r) > 0.35 ? tone[1] : (x & 3) === 0 ? tone[3] : tone[2]));
    l.poly(rim(r, 0), (x, y) => (x - cx + (y - cy) * 2 < -r * 0.35 ? tone[5] : tone[4])).ring(cx, cy, r * 0.8, r * 0.29, tone[2]);
  }, ink);
}

export default (w, h) => {
  const p = new Pic(w, h, bands([night, night, dim], (x, y) => y / 78, { soft: 0.4 }));
  stars(p, 60, [grey[3], grey[5], grey[1]], 8, (x, y) => y < 74);
  // The table it stands on.
  p.rect(0, 82, w, h, bands([felt, '#231f24', dim], (x, y) => (y - 82) / 33, { soft: 0.5 })).rect(0, 82, w, 1, grey[1]);

  // The round foot, with a scale of days cut into its edge.
  const cx = 124;
  part(p, (l) => l.oval(cx, 101, 100, 13, brass[1]).oval(cx, 97, 100, 13, brass[2]).oval(cx, 95, 100, 13, brass[4]).oval(cx, 95, 92, 11, brass[2]).oval(cx, 95.6, 91, 10.6, '#3a2626'), ink);
  for (let i = 0; i < 72; i++) { const a = (i / 72) * 2 * PI; p.dot(cx + 96 * cos(a), 95 + 12 * sin(a), i % 6 ? brass[2] : ink); }

  // The clockwork: a big wheel in the middle, and smaller ones that drive it.
  gear(p, 62, 93, 24, 18, 3, brass, 0.1);
  gear(p, 186, 93, 20, 14, 3, brass);
  gear(p, cx, 90, 42, 28, 4, brass);
  gear(p, cx, 82, 22, 18, 3, sand, 0.2);
  part(p, (l) => l.rect(61, 82, 3, 10, brass[3]).rect(61, 82, 1, 10, brass[5]), ink);
  part(p, (l) => l.rect(185, 86, 3, 7, brass[3]).rect(185, 86, 1, 7, brass[5]), ink);

  // The planets, each at the end of its own arm. Whatever is at the back is drawn first.
  const arms = [
    { deg: 200, long: 100, y: 66, up: 14, r: 10, tone: blue },
    { deg: 236, long: 72, y: 62, up: 18, r: 5, tone: sand },
    { deg: 318, long: 74, y: 56, up: 20, r: 7, tone: green },
    { deg: 346, long: 100, y: 62, up: 18, r: 11, tone: sand, ring: true },
    { deg: 152, long: 66, y: 60, up: 8, r: 14, tone: rust, bands: true },
    { deg: 28, long: 44, y: 66, up: 9, r: 6, tone: blue, land: true },
  ];
  const draw = ({ deg, long, y, up, r, tone, ring, bands: stripes, land }) => {
    const a = (deg / 180) * PI, x1 = cx + long * cos(a), y1 = y + long * 0.3 * sin(a);
    part(p, (l) => l.line([[cx, y + 1], [x1, y1 + 1]], brass[2]).line([[cx, y], [x1, y1]], brass[5]).rect(x1 - 2, y1 - 1, 5, 3, brass[4]).rect(x1, y1 - up, 1, up, brass[5]).rect(x1 + 1, y1 - up, 1, up, brass[2]).rect(x1 - 1, y1 - up, 4, 1, brass[6]), ink);
    const px = Math.round(x1), py = Math.round(y1 - up - r - 1), hoop = (low) => { const l = p.layer(); for (let q = r + 5; q <= r + 9; q += 0.5) l.ring(px, py, q, q * 0.3, q === r + 7 ? ink : q > r + 7 ? sand[3] : cream, 0.2); l.outline(ink); p.put(l, 0, 0, { only: (u, v) => (v - py - (u - px) * 0.2 > 0) === low }); };
    if (ring) hoop(false);
    ball(p, px, py, r, [stripes ? tone[2] : tone[1], tone[2], tone[3], tone[4], tone[5], tone[6]], (u, v) => (stripes ? (((u - 0.25) / 0.28) ** 2 + ((v - 0.35) / 0.16) ** 2 < 1 ? -0.25 : Math.sin(v * 12) > 0.4 ? -0.16 : 0) : 0));
    if (land) p.dots([[px - 3, py - 2], [px - 2, py - 2], [px - 2, py - 1], [px - 1, py], [px - 3, py - 1], [px + 1, py - 4], [px + 2, py - 3], [px + 2, py + 1], [px + 3, py + 2], [px + 2, py + 2], [px + 1, py - 3]], green[5]);
    if (ring) hoop(true);
    return [px, py];
  };
  arms.slice(0, 4).forEach(draw);
  // The column, and the lamp on top of it.
  part(p, (l) => { l.rect(cx - 2, 40, 5, 42, brass[3]).rect(cx - 2, 40, 1, 42, brass[6]).rect(cx + 2, 40, 1, 42, brass[1]); for (const [y, k] of [[44, 4], [54, 5], [60, 5], [66, 6], [74, 8]]) l.rect(cx - k, y, k * 2 + 1, 3, brass[4]).rect(cx - k, y, k * 2 + 1, 1, brass[6]).rect(cx + k - 2, y + 1, 3, 2, brass[2]); }, ink);
  for (let i = 0; i < 20; i++) { const a = (i / 20) * 2 * PI, k = i % 2 ? 19 : 23; p.line([[cx + 17 * cos(a), 27 + 17 * sin(a)], [cx + k * cos(a), 27 + k * sin(a)]], sand[i % 2 ? 3 : 4]); }
  ball(p, cx, 27, 14, [rust[4], sand[3], sand[4], sand[5], cream, cream]);
  arms.slice(4).forEach(draw);

  // Mercury has the longest arm of all, and a glass in front so that it can be seen.
  part(p, (l) => l.line([[cx, 75], [212, 91]], brass[2], 2).line([[cx, 74], [212, 90]], brass[5]).rect(214, 100, 3, 10, brass[3]).rect(206, 109, 19, 3, brass[4]).rect(206, 109, 19, 1, brass[6]), ink);
  part(p, (l) => l.oval(215, 80, 21, 21, brass[2]).oval(214.6, 79.6, 20, 20, brass[5]).oval(215, 80, 18, 18, '#3b4a55'), ink);
  p.poly([[199, 74], [208, 65], [212, 65], [198, 79]], '#58707d').poly([[222, 96], [231, 87], [232, 90], [226, 96]], '#58707d');
  ball(p, 216, 81, 12, [grey[1], grey[2], grey[3], grey[4], grey[5], grey[6]]);
  for (const [x, y, r] of [[212, 77, 2.4], [220, 84, 3], [213, 87, 1.6], [221, 75, 1.4]]) p.oval(x, y, r, r * 0.9, grey[2]).oval(x + 0.6, y + 0.7, r * 0.7, r * 0.6, grey[3]);

  // The crank.
  part(p, (l) => l.rect(24, 88, 22, 3, brass[3]).rect(24, 88, 22, 1, brass[6]).line([[24, 89], [17, 103]], brass[4], 3).rect(9, 102, 10, 4, rust[3]).rect(9, 102, 10, 1, rust[5]), ink);
  return p;
};
