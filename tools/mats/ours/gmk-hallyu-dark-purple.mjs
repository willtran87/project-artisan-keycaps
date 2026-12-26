// Our own: old tiled roofs that roll like waves, and a wave of light sticks coming down the lane.
import { Pic, bands, hash, mix } from '../kit.mjs';
import { hills, part, stars } from '../bits.mjs';

export const shows = 'Tiled roofs rolling like waves in the night, and a lane full of people with light sticks.';

const ink = '#120c1c', night = '#1d1628', dark = '#2b2139', mid = '#3d3150', plum = '#55446e', mauve = '#75618f', haze = '#9d87b5', moon = '#e9dcef', pink = '#e58ab8', rose = '#b8558c', warm = '#f3c987', amber = '#c98a5a', teal = '#4c8186';

/** A tiled roof from the front. The ridge sags, the eaves curl up at both ends, and every row of tiles ends in a round one. */
function roof(p, cx, y0, a, y1, b, { sag = 3, lift = 6, gap = 5, end = 0, tone = [night, dark, mid, plum, mauve], edge = null }) {
  const top = (u) => y0 + sag * (1 - u * u), low = (u) => y1 - lift * Math.abs(u) ** 3, us = Array.from({ length: 41 }, (_, i) => i / 20 - 1), at = (u, t) => [cx + u * (a + (b - a) * t ** 1.25), top(u) + (low(u) - top(u)) * t];
  const l = part(p, (l) => {
    l.poly([...us.map((u) => at(u, 0)), ...[0.25, 0.5, 0.75].map((t) => at(1, t)), ...us.slice().reverse().map((u) => at(u, 1)), ...[0.75, 0.5, 0.25].map((t) => at(-1, t))], tone[1]);
    const n = Math.round(b / gap);
    for (let i = -n; i <= n; i++) { const line = Array.from({ length: 9 }, (_, k) => at(i / n, k / 8)); if (gap > 4) l.line(line.map(([x, y]) => [x + 1, y]), tone[0]).line(line.map(([x, y]) => [x - 1, y]), tone[2]); l.line(line, i % 2 && gap < 5 ? tone[2] : tone[3]); }
    // The eave, then the ridge and the two ridges that run down to the corners.
    l.line(us.map((u) => at(u, 1)), tone[2], end ? 2 : 1);
    for (const s of [-1, 1]) l.line(Array.from({ length: 9 }, (_, k) => at(s, k / 8)), tone[3], end ? 3 : 2).line(Array.from({ length: 9 }, (_, k) => { const [x, y] = at(s, k / 8); return [x - 1, y - 1]; }), tone[4]);
    l.line(us.map((u) => [cx + u * (a + 2), top(u) - (Math.abs(u) > 0.94 ? 1 : 0)]), tone[2], end ? 5 : 2).line(us.map((u) => [cx + u * (a + 2), top(u) - (end ? 2 : 1)]), tone[4]);
    if (end) { l.line(us.map((u) => [cx + u * (a + 1), top(u) + 1]), haze); for (const s of [-1, 1]) l.rect(cx + s * (a + 2) - 2, y0 - 5, 5, 8, tone[3]).rect(cx + s * (a + 2) - 2, y0 - 5, 5, 1, haze); }
  }, edge);
  if (end) { const n = Math.round(b / gap); for (let i = -n; i <= n; i++) { const [x, y] = at(i / n, 1), r = Math.round(x), v = Math.round(y) + 1; part(p, (k) => k.oval(r, v, end, end, tone[3]), ink); p.dots([[r - 2, v], [r + 2, v], [r, v - 2], [r, v + 2]], haze).dots([[r - 1, v - 1], [r + 1, v - 1], [r - 1, v + 1], [r + 1, v + 1]], mauve).dot(r, v, pink); } }
  return l;
}
/** A paper window with light behind it. */
const windows = (l, x, y, n, high) => { l.rect(x, y, n, high, (u, v) => (v - y > high * 0.55 ? amber : warm)); for (let i = 0; i <= n; i += 4) l.rect(x + i, y, 1, high, ink); for (let j = 3; j < high; j += 5) l.rect(x, y + j, n, 1, ink); };

export default (w, h) => {
  const p = new Pic(w, h, bands([night, night, dark, dark, mid, plum], (x, y) => y / 60 + 0.0007 * (x - 130), { soft: 0.6 }));
  stars(p, 90, [haze, moon, mauve], 6, (x, y) => y < 44 && Math.hypot(x - 52, y - 21) > 20);
  // The moon behind long thin clouds.
  p.oval(52, 21, 15, 15, mid).oval(52, 21, 12, 12, moon).oval(56, 18, 3, 2, '#cdbbd8').oval(48, 25, 4, 2.4, '#cdbbd8').oval(55, 28, 2, 1, '#cdbbd8');
  for (const [x, y, n] of [[20, 25, 44], [40, 28, 50], [96, 14, 40], [84, 17, 30], [222, 9, 34], [206, 12, 26]]) p.oval(x + n / 2, y, n / 2, 1.2, mid).rect(x + 6, y - 1, n - 14, 1, plum);

  // The new town far away, and the tower on its hill.
  for (let i = 0; i < 34; i++) { const x = 96 + i * 5, high = 8 + Math.floor(hash(i, 1, 2, 4) * 17), y = 58 - high; p.rect(x, y, 5, 30, i % 2 ? dark : '#342946'); for (let v = y + 2; v < 56; v += 3) for (let u = x + 1; u < x + 4; u += 2) if (hash(u, v, 3, 3) > 0.62) p.dot(u, v, hash(u, v, 1, 3) > 0.7 ? amber : mauve); }
  p.blob([[150, 64], [172, 48], [194, 37], [206, 36], [222, 42], [244, 54], [262, 64]], '#241b31');
  for (let i = 0; i < 16; i++) p.oval(166 + i * 5.4, 53 - 13 * Math.sin((i / 15) * Math.PI) + (i % 3), 3.4, 3, '#241b31');
  part(p, (l) => l.rect(201, 18, 3, 22, mauve).rect(203, 18, 1, 22, plum).rect(198, 15, 9, 4, haze).rect(198, 17, 9, 1, pink).rect(200, 12, 5, 3, mauve).rect(202, 1, 1, 11, haze).rect(199, 36, 7, 4, plum), null);
  p.dot(202, 1, pink).dot(202, 7, pink);
  p.rect(0, 60, w, h, night);
  hills(p, 60, 4, 30, dark, 12, 0, 150);

  // Rows of roofs, each one nearer.
  const far = [night, '#33284a', mid, '#4a3b61', plum];
  for (const [x, y, n] of [[8, 53, 17], [40, 56, 19], [76, 54, 18], [110, 57, 17], [143, 55, 14], [184, 57, 16], [216, 55, 19], [250, 57, 17]]) { p.rect(x - n + 5, y + 8, n * 2 - 10, 12, night); for (let i = -1; i <= 1; i++) if ((x + i) % 3) p.rect(x + i * 7 - 1, y + 10, 3, 3, amber); roof(p, x, y, n * 0.6, y + 9, n, { sag: 1.5, lift: 3, gap: 3, tone: far }); }
  // The lane, before the near roofs hide its sides.
  const lane = p.layer().blob([[164, 60], [167, 63], [162, 71], [166, 80], [178, 95], [190, 122], [122, 122], [140, 96], [152, 80], [154, 71]], mid);
  for (const [x, y, a, b] of [[24, 67, 26, 40], [104, 69, 27, 41], [212, 68, 25, 38], [266, 70, 22, 36]]) { p.rect(x - b + 7, y + 13, b * 2 - 14, 18, night); for (let i = -2; i <= 2; i++) p.rect(x + i * 12 - 3, y + 17, 7, 6, amber).rect(x + i * 12, y + 17, 1, 6, night).rect(x + i * 12 - 3, y + 17, 7, 1, warm); roof(p, x, y, a, y + 15, b, { sag: 2.4, lift: 5, gap: 4, edge: ink }); }

  // The wave: a shimmer of lights far up the lane, then heads and raised hands, row after row.
  lane.all((x, y) => (lane.has(x, y) ? bands([plum, '#6b4a78', '#6b4a78', plum, mid], (u, v) => (v - 60) / 52, { soft: 0.8 })(x, y) : null)); p.put(lane);
  for (let y = 62; y < 86; y += y < 74 ? 2 : 3) for (let x = 126 + (y % 5); x < 196; x += y < 74 ? 3 : 4) if ([-1, 0, 1].every((k) => lane.has(x + k, y + 1))) p.dot(x, y, [pink, moon, pink, warm][(x * 3 + y) % 4]).dot(x, y + 1, y < 74 ? plum : ink);
  const crowd = [[153, 88, -1, 0], [163, 87, 1, 1], [147, 95, 1, 2], [158, 96, -1, 3], [169, 95, 1, 4], [141, 104, -1, 3], [152, 104, 1, 0], [164, 105, 1, 2], [175, 104, 1, 1], [147, 114, -1, 1], [159, 114, 1, 4], [171, 115, -1, 3], [182, 114, 1, 0]];
  for (const [x, y, s, k] of crowd) {
    const coat = [mauve, rose, teal, '#8a5f96', haze][k], side = x + s * 3 - (s < 0 ? 1 : 0);
    part(p, (l) => l.rect(x - 2, y + 3, 5, 12, coat).rect(x + 1, y + 3, 2, 12, mix(coat, night, 0.4)).rect(x - 1, y - 1, 3, 4, dark).rect(x - 1, y - 1, 3, 1, mauve).rect(x + s * 3, y - 1, 1, 6, coat), ink);
    p.rect(side, y - 6, 2, 5, [pink, pink, warm, haze, pink][(x + y) % 5]).rect(side, y - 6, 2, 1, moon);
  }

  // The near houses. Under the eaves: painted beams, posts, paper windows.
  const house = (cx, y0, a, y1, b) => {
    part(p, (l) => {
      l.rect(cx - b + 16, y1 - 6, b * 2 - 32, 40, dark);
      l.rect(cx - b + 14, y1 + 2, b * 2 - 28, 4, plum); for (let x = Math.round(cx - b + 15); x < cx + b - 15; x += 6) l.rect(x, y1 + 2, 3, 3, teal).rect(x + 1, y1 + 3, 1, 1, pink);
      for (let x = Math.round(cx - b + 20); x < cx + b - 30; x += 28) { windows(l, x + 4, y1 + 9, 20, 24); l.rect(x - 1, y1 + 6, 3, 30, mid).rect(x - 1, y1 + 6, 1, 30, plum); }
    }, ink);
    roof(p, cx, y0, a, y1, b, { sag: 6, lift: 9, gap: 9, end: 3, edge: ink });
  };
  house(54, 68, 56, 95, 80);
  house(236, 74, 34, 99, 56);

  // Silk lanterns at two corners, and two magpies on the ridge who came for the view.
  for (const [x, y] of [[126, 92], [187, 96]]) { p.line([[x, y - 5], [x, y]], ink); part(p, (l) => l.rect(x - 4, y, 9, 11, rose).rect(x - 4, y, 9, 4, teal).rect(x - 4, y, 2, 11, pink).rect(x - 1, y + 5, 3, 4, warm).rect(x - 2, y + 11, 5, 1, amber).rect(x, y + 12, 1, 5, pink), ink); }
  for (const [x, y, flip] of [[108, 60, true], [78, 68, false]]) {
    const l = p.layer().stamp(x - 7, y - 9, `
    ...kkk.........
    ..kkmkk........
    aakkkkkk.......
    ...kwwkkkk.....
    ..wwwwkbbbkk...
    ..wwwwwkbbbkkk.
    ...wwwwkkk.kkkk
    ....www......kk
    .....a.a.......
    .....a.a.......`, { k: ink, m: moon, w: moon, b: teal, a: amber }, { flip });
    p.put(l.layer().put(l).outline(haze).put(l));
  }
  return p;
};
