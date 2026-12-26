// Our own: one line of dancers that folds back and forth until the floor is full.
import { Pic, bands, hash, mix, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A long conga line folding back and forth over a purple dance floor under a mirror ball.';

const purple = shades('#4a2d66'), mauve = shades('#6a6072'), ink = '#170e24', night = '#2a1c3c', deep = '#20142f', lilac = '#b79bdc', pink = '#d889b8', pale = '#ece0f4', amber = '#f0bd68', skins = ['#e6bd9f', '#b98463', '#8a5a48'], hairs = ['#3a2334', '#6b4038', '#c9a05a', '#201426'];
const COATS = [[purple[5], purple[4]], [pink, '#a95f92'], [mauve[5], mauve[3]], [lilac, '#8a6cb4'], [purple[4], purple[2]], [pale, mauve[5]], [amber, '#b9824a']];

/** One dancer from the side, `n` dots tall, feet at y, going to `way` (1 right, -1 left). Far ones are plainer. */
function dancer(p, x, y, n, way, i, { first = false, last = false } = {}) {
  const u = n / 40, X = (v) => x + way * v * u, Y = (v) => y - v * u, [coat, fold] = COATS[i % COATS.length], skin = skins[(i * 5) % 3], hair = hairs[(i * 7) % 4], up = i % 2, big = n > 30, legs = [ink, purple[1], mauve[1]][i % 3];
  const dim = (c) => (n < 20 ? mix(c, night, 0.45) : n < 30 ? mix(c, night, 0.18) : c), hop = up ? 1 : 0;
  part(p, (l) => {
    // One leg stands, the other is out to the side, all on the same beat.
    const cloth = dim(mix(legs, pale, 0.12)), shoe = (a, b) => l.rect(Math.min(X(a - 2), X(a + 3)), Y(b + 1), 4.6 * u, 2, dim(pale));
    l.line([[X(-2), Y(16)], [X(-3), Y(9)], [X(-3), Y(2)]], cloth, 3.8 * u).line(up ? [[X(2), Y(16)], [X(6), Y(11)], [X(10), Y(6)]] : [[X(2), Y(16)], [X(4), Y(9)], [X(4), Y(2)]], cloth, 3.8 * u);
    if (n > 20) { shoe(-3, 1); if (up) l.oval(X(11), Y(5), 1.6 * u, 1.6 * u, dim(pale)); else shoe(4, 1); }
    l.poly([[X(-5), Y(28)], [X(4), Y(28)], [X(5), Y(14)], [X(-6), Y(14)]], dim(coat)).poly([[X(-5), Y(28)], [X(-2), Y(28)], [X(-3), Y(14)], [X(-6), Y(14)]], dim(fold));
  }, n > 20 ? ink : null);
  part(p, (l) => { l.oval(X(0), Y(33 + hop), 4.6 * u, 5 * u, dim(skin)); const s = i % 5; l.poly([[X(-5), Y(39 + hop)], [X(3), Y(40 + hop)], [X(5), Y(36 + hop)], [X(-1), Y(35 + hop)], [X(-2), Y(s === 1 ? 24 : 30)], [X(-6), Y(s === 1 ? 24 : 31)]], dim(hair)); if (s === 2) l.oval(X(-3), Y(41), 2.4 * u, 2.4 * u, dim(hair)); if (s === 3) l.poly([[X(-3), Y(39)], [X(4), Y(39)], [X(1), Y(48)]], dim(amber)); if (s === 4) l.rect(Math.min(X(-5), X(6)), Y(38), 11 * u, 2 * u, dim(pink)).rect(Math.min(X(-4), X(4)), Y(41), 8 * u, 3 * u, dim(pink)); }, n > 20 ? ink : null);
  if (big) { p.rect(X(2.6), Y(34), 1, 2, ink).line([[X(2), Y(30)], [X(4), Y(31)]], i % 3 ? ink : '#a8425e'); } else if (n > 20) p.dot(X(2.4), Y(33.5), ink);
  // Hands on the one in front, or in the air for the one who has nobody.
  part(p, (l) => { const c = dim(mix(coat, ink, 0.12)); if (first) l.line([[X(1), Y(26)], [X(9), Y(31)], [X(11), Y(41)]], c, 3.4 * u).oval(X(11), Y(42), 1.8 * u, 1.8 * u, dim(skin)); else l.line([[X(0), Y(25)], [X(7), Y(22)], [X(13), Y(25)]], c, 3.2 * u).oval(X(14), Y(25), 1.6 * u, 1.6 * u, dim(skin)); }, n > 20 ? ink : null);
}

export default (w, h) => {
  const p = new Pic(w, h, bands([deep, night, purple[1], purple[2]], (x, y) => y / 58, { soft: 0.6 }));
  // The wall: panels, and spots of light that the ball throws at it.
  for (let x = 10; x < w; x += 24) p.rect(x, 0, 1, 50, night);
  const bx = 130, by = 15;
  for (const [a, b, c] of [[-150, -112, 60], [-96, -74, 60], [74, 96, 60], [112, 150, 60]]) p.poly([[bx, by], [bx + a, c], [bx + b, c]], (x, y) => (y > 47 ? null : mix(p.get(x, y), purple[5], 0.22)));
  for (let r = 24; r < 150; r += 13) for (let k = 0; k < 12; k++) { const a = 0.08 + (k / 12) * Math.PI + (r % 2) * 0.13, x = bx + r * 1.15 * Math.cos(a), y = by + r * 0.42 * Math.sin(a) - 4; if (y > 2 && y < 44) p.rect(x, y, 3, 2, k % 3 ? purple[4] : lilac); }

  // The floor, in lit tiles that shrink as they go back.
  const eye = 22, tile = [purple[2], purple[3], purple[2], '#57397a', mauve[2]];
  for (let y = 50; y < h; y++) for (let x = 0; x < w; x++) {
    const d = y - eye, col = Math.floor((x - 130) * 3.1 / d + 100), row = Math.floor(310 / d * 1.0 + 0.4), next = Math.floor((x + 1 - 130) * 3.1 / d + 100), below = Math.floor(310 / (d + 1) + 0.4);
    p.dot(x, y, next !== col || below !== row ? night : tile[Math.floor(hash(col, row, 9, 4) * 5)]);
  }
  p.rect(0, 49, w, 1, ink).rect(0, 48, w, 1, purple[4]);

  // Speakers as tall as the room, one stack on each side.
  for (const x0 of [-2, 238]) part(p, (l) => { l.rect(x0, 8, 24, 48, mauve[1]).rect(x0, 8, 24, 1, mauve[4]); for (const [y, r] of [[17, 5], [32, 8], [48, 6]]) l.oval(x0 + 12, y, r, r, mauve[3]).oval(x0 + 12, y, r - 2, r - 2, ink).oval(x0 + 12, y, 1.4, 1.4, lilac); }, ink);
  // The ball.
  p.rect(bx, 0, 1, 5, ink);
  part(p, (l) => l.oval(bx, by, 11, 11, (x, y) => { const v = Math.floor((y - by + 12) / 3), t = (x - bx) / Math.sqrt(Math.max(1, 132 - (y - by) ** 2)), u = Math.floor(Math.asin(Math.max(-1, Math.min(1, t))) * 3.2 + 10); return (y - by + 12) % 3 === 0 ? purple[2] : hash(u, v, 2, 2) < 0.22 ? pale : t + (y - by) / 14 < -0.3 ? lilac : t + (y - by) / 14 < 0.35 ? purple[5] : purple[3]; }), ink);
  for (const [x, y] of [[124, 8], [136, 19]]) p.dots([[x - 2, y], [x - 1, y], [x + 1, y], [x + 2, y], [x, y - 2], [x, y - 1], [x, y + 1], [x, y + 2], [x, y]], '#ffffff');

  // The line. It starts far off on the left, turns at the right wall, turns again, and its head comes out in front.
  let i = 0;
  for (let x = 30; x < 226; x += 10) dancer(p, x, 58, 19, 1, i++);
  dancer(p, 241, 67, 24, -1, i++);
  for (let x = 224; x > 34; x -= 14) dancer(p, x, 79, 27, -1, i++);
  dancer(p, 27, 84, 29, -1, i++); dancer(p, 14, 95, 34, 1, i++);
  for (let x = 32; x < 206; x += 21) dancer(p, x, 112, 41, 1, i++);
  dancer(p, 221, 112, 41, 1, 27, { first: true });
  // The far rows bring many near shades of the same few colours: keep the 44 that are used most.
  const keep = p.colours().slice(0, 44).map(([c]) => c), rgb = (c) => [1, 3, 5].map((k) => parseInt(c.slice(k, k + 2), 16)), near = (c) => keep.map((k) => [rgb(k).reduce((t, v, j) => t + (v - rgb(c)[j]) ** 2, 0), k]).sort((a, b) => a[0] - b[0])[0][1], known = new Map();
  return p.each((c) => { if (!known.has(c)) known.set(c, keep.includes(c) ? c : near(c)); return known.get(c); });
};
