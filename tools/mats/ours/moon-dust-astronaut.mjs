// Our own: what moon dust is for.
import { Pic, bands, hash, mix, noise, shades, smooth } from '../kit.mjs';
import { hills, part, stars } from '../bits.mjs';

export const shows = 'Two astronauts jumping a dune in their rover, a fan of moon dust behind it, and glass gardens on the hill.';

const ink = '#0d0d28', sky = ['#12122e', '#161638', '#201b4c', '#30246a', '#452c80', '#5a3490', '#7a57b4'], dust = ['#33246a', '#4e3488', '#6d55aa', '#8a7bc8', '#a8b0e8', '#ccd3f4', '#eceffb'], mint = ['#5f8f94', '#8fb9b5', '#cfe4dc', '#f1faf5'], warm = '#ffcf8a', coral = '#e8857a', rock = shades('#5a3490');

/** Somebody in a space suit, by their joints. `limbs` are [far or near, wide, points, size of the glove or boot]. */
function astronaut(p, { limbs, hip, chest, head, look, pack }, tip = rock[4]) {
  const limb = ([, wide, pts, end], c) => { part(p, (l) => l.line(pts, c, wide), ink); if (end) part(p, (l) => l.oval(...pts.at(-1), end, end * 0.8, tip), ink); };
  limbs.filter((l) => l[0] === 'far').forEach((l) => limb(l, mint[1]));
  part(p, (l) => l.line(pack, dust[3], 8).each((c, x) => (x < pack[0][0] - 1 ? dust[4] : c)), ink);
  const body = part(p, (l) => l.line([hip, chest], mint[3], [10, 11]), ink);
  body.each((c, x, y) => (c === ink ? c : body.get(x + 1, y) === ink || body.get(x + 2, y) === ink ? mint[1] : c)); p.put(body);
  p.rect(chest[0], chest[1], 5, 4, dust[2]).rect(chest[0] + 1, chest[1] + 1, 1, 1, coral).rect(chest[0] + 3, chest[1] + 1, 1, 1, warm);
  const bowl = part(p, (l) => l.oval(...head, 7.4, 7, mint[3]), ink);
  bowl.each((c, x, y) => (c === ink ? c : x + y > head[0] + head[1] + 7 ? mint[1] : c)); p.put(bowl);
  part(p, (l) => l.oval(head[0] + look * 3, head[1], 4.4, 4.2, rock[1]).oval(head[0] + look * 3 + 1, head[1] + 2, 2.6, 1.4, coral).rect(head[0] + look * 3 - 2, head[1] - 3, 3, 1, mint[3]).rect(head[0] + look * 3 - 3, head[1] - 2, 1, 2, mint[3]), ink);
  limbs.filter((l) => l[0] === 'near').forEach((l) => limb(l, mint[3]));
}

export default (w, h) => {
  const p = new Pic(w, h, bands(sky, (x, y) => y / 84, { soft: 0.6 }));
  // The Milky Way from the top left down to the hills.
  const way = (x, y) => (y - 6 - x * 0.24) / 15 + (noise(x / 16, y / 9, 3) - 0.5) * 1.7;
  p.each((c, x, y) => { const d = Math.abs(way(x, y)); return d < 0.42 ? mix(c, dust[3], 0.34) : d < 0.8 ? mix(c, dust[3], 0.17) : c; });
  stars(p, 170, [dust[4], '#ffffff', dust[3]], 17, (x, y) => y < 70);
  for (let i = 0; i < 60; i++) { const x = Math.floor(hash(i, 3, 8, 1) * w), y = Math.floor(6 + x * 0.24 + (hash(i, 4, 8, 1) - 0.5) * 20); p.dot(x, y, i % 4 ? dust[4] : mint[2]); }

  // Far mountains, sharp because no wind ever blew on them.
  hills(p, 62, 15, 24, (x, y, top) => (y - top < 2 ? dust[3] : dust[1]), 5);
  hills(p, 72, 10, 18, (x, y, top) => (y - top < 1 ? dust[4] : rock[2]), 14);
  hills(p, 80, 4, 40, (x, y, top) => (y - top < 1 ? dust[5] : bands([dust[3], dust[2], dust[2]], (a, b) => (b - 78) / 30, { soft: 0.6 })(x, y)), 9);

  // The gardens: three glass domes, joined up.
  part(p, (l) => l.rect(176, 74, 74, 5, mint[1]).rect(176, 74, 74, 1, mint[3]), ink);
  for (const [x, r, seed] of [[186, 11, 1], [244, 9, 3], [215, 19, 2]]) {
    const half = (k) => Array.from({ length: 41 }, (_, i) => [x - r * k * Math.cos((i / 40) * Math.PI), 79 - r * 1.08 * Math.sin((i / 40) * Math.PI)]), dome = p.layer().poly(half(1), (u) => (u - x > r * 0.45 ? mint[1] : mint[2])), glass = p.layer().put(dome);
    for (let i = 0; i < r * 1.1; i++) { const u = x - r + 2 + hash(i, seed, 1, 9) * (r * 2 - 4), n = r * (0.25 + 0.5 * hash(i, seed, 2, 9)) * Math.sqrt(Math.max(0.1, 1 - ((u - x) / r) ** 2)); for (const [a, b, c] of [[0, 2.4, mint[0]], [-1, 1.4, i % 3 ? '#7fae8e' : coral]]) for (let v = 78 - n; v < 79; v += 2) if (dome.has(Math.round(u + a), Math.round(v))) dome.oval(u + a, v, b, b * 0.7, (e, f) => (glass.has(e, f) ? c : null)); }
    dome.outline(ink); p.put(dome);
    for (const k of [-0.55, 0, 0.55]) p.line(half(k), mint[3]);
    p.rect(x - r * 0.8, 78 - Math.round(r * 0.45), r * 1.6, 1, (u, v) => (dome.has(u, v) ? mint[3] : null)).rect(x - r - 1, 78, r * 2 + 3, 3, ink).rect(x - r, 78, r * 2 + 1, 2, dust[4]);
  }
  part(p, (l) => l.rect(212, 72, 7, 8, dust[2]).rect(213, 73, 5, 7, warm), ink);
  part(p, (l) => l.rect(198, 48, 1, 26, dust[4]).oval(196, 48, 4, 3, mint[2], 0.6).oval(197, 47, 2, 1.4, mint[0], 0.6), ink);

  // The dune, with a lip, and the hollow behind it that they are clearing.
  const dune = smooth([[-10, 104], [14, 98], [34, 88], [50, 83], [60, 87], [74, 99], [104, 107], [146, 104], [186, 95], [222, 92], [270, 96]]);
  const topAt = (x) => { const i = dune.findIndex((q) => q[0] >= x), a = dune[Math.max(0, i - 1)], b = dune[i]; return a[1] + ((b[1] - a[1]) * (x - a[0])) / Math.max(0.01, b[0] - a[0]); };
  for (let x = 0; x < w; x++) { const top = Math.round(topAt(x)), dark = Math.max(0, topAt(x + 4) - topAt(x - 4) - 0.8) * 2.6; for (let y = top; y < h; y++) p.dot(x, y, y === top ? dust[6] : y < top + dark ? dust[3] : bands([dust[5], dust[4], dust[4], dust[3]], (a, b) => (b - topAt(a)) / 34, { soft: 0.6 })(x, y)); p.dot(x, top - 1, ink); }
  for (const [x, y, rx, ry] of [[176, 107, 15, 4], [236, 104, 11, 3], [22, 109, 9, 3]]) p.oval(x + 1, y + 1, rx, ry, dust[6]).oval(x, y, rx, ry, dust[1]).oval(x + 1.5, y + 1.2, rx - 2, ry - 1.2, dust[3]);
  for (const d of [0, 5]) p.line(smooth([[-4, 107 + d], [16, 101 + d], [34, 91 + d], [49, 86 + d]]), (x, y) => ((x + d) % 3 ? dust[2] : dust[6]));

  // The dust: with no air it does not hang about but flies in clean arcs.
  const fan = p.layer(), arc = (k, t) => [62 - (16 + 58 * k) * t, 86 - (34 + 52 * k) * t + 30 * t * t], along = (k) => Array.from({ length: 34 }, (_, i) => arc(k, (i / 33) * (1.1 + 1.6 * k)));
  for (const [k, wide, c] of [[1, 0.035, dust[2]], [0.92, 0.05, dust[3]], [0.83, 0.06, dust[4]], [0.75, 0.04, dust[2]], [0.69, 0.08, dust[5]], [0.59, 0.05, dust[3]], [0.52, 0.09, dust[4]], [0.42, 0.05, dust[6]], [0.35, 0.07, dust[3]], [0.27, 0.08, dust[5]], [0.18, 0.06, dust[4]], [0.1, 0.12, dust[6]]]) fan.poly([...along(k), ...along(k - wide - 0.012).reverse()], c);
  p.put(fan, 0, 0, { only: (x, y) => y < topAt(x) - 1 });
  for (let i = 0; i < 70; i++) { const k = 0.3 + hash(i, 1, 2, 5) * 0.8, [x, y] = arc(k, 0.5 + hash(i, 2, 2, 5) * 1.6), n = 1 + (i % 3 === 0 ? 1 : 0); if (y < topAt(Math.max(0, x)) - 3) p.rect(x, y, n, n, [dust[6], dust[3], dust[5]][i % 3]); }

  // The rover, nose up. (u, v) runs along it and up from its frame.
  const a = -0.2, R = (u, v) => [92 + u * Math.cos(a) + v * Math.sin(a), 74 + u * Math.sin(a) - v * Math.cos(a)], shape = (l, pts, c) => l.poly(pts.map(([u, v]) => R(u, v)), c);
  p.oval(100, 111, 28, 1.6, dust[2]);
  const wheel = (u, v, r, c) => { const [x, y] = R(u, v); part(p, (l) => l.oval(x, y, r, r, dust[1]).oval(x, y, r - 2, r - 2, c).oval(x, y, r - 4, r - 4, dust[1]), ink); for (let i = 0; i < 8; i++) { const t = i * Math.PI / 4 + 0.3; p.line([[x + 2 * Math.cos(t), y + 2 * Math.sin(t)], [x + (r - 3) * Math.cos(t), y + (r - 3) * Math.sin(t)]], c); } p.oval(x, y, 1.6, 1.6, warm); };
  wheel(-17, -9, 8, dust[3]); wheel(27, -9, 8, dust[3]);
  part(p, (l) => { shape(l, [[-34, 5], [30, 5], [36, 1], [33, -3], [-32, -3]], mint[2]); shape(l, [[-33, 0], [35, 0], [33, -3], [-32, -3]], mint[0]); }, ink);
  part(p, (l) => { shape(l, [[-34, 6], [-20, 6], [-20, 16], [-34, 16]], coral); shape(l, [[-34, 14], [-20, 14], [-20, 16], [-34, 16]], '#f6b7a4'); shape(l, [[-28, 6], [-26, 6], [-26, 16], [-28, 16]], rock[2]); }, ink);
  part(p, (l) => l.line([R(-32, 16), R(-34, 38)], mint[2]).poly([R(-34, 38), R(-48, 36), R(-47, 28), R(-33, 30)], warm), ink);
  for (const u of [-12, 7]) part(p, (l) => shape(l, [[u - 3, 5], [u + 7, 5], [u + 7, 8], [u, 8], [u - 2, 20], [u - 5, 20]], rock[4]), ink);
  part(p, (l) => l.line([R(24, 4), R(20, 16)], mint[1], 2).line([R(27, 5), R(29, 28)], mint[2]).poly([R(24, 30), R(27, 24), R(36, 26), R(35, 32)], mint[2]).line([R(24, 30), R(35, 32)], mint[3]), ink);
  const seat = (u, up) => ({ hip: R(u + 3, 11), chest: R(u + 2, 20), head: R(u + 3, 33), look: 1, pack: [R(u - 5, 23), R(u - 4, 13)], limbs: [['far', 5, [R(u + 6, 11), R(u + 14, 13), R(u + 16, 6)], 3], ['near', 5, [R(u + 4, 10), R(u + 13, 11), R(u + 14, 4)], 3], ...(up ? [['far', 4, [R(u + 5, 22), R(u + 13, 28), R(u + 14, 37)], 2.6], ['near', 4, [R(u, 22), R(u - 8, 28), R(u - 8, 38)], 2.6]] : [['far', 4, [R(u + 5, 21), R(u + 10, 18), R(u + 15, 19)], 2.6], ['near', 4, [R(u + 1, 21), R(u + 6, 15), R(u + 13, 17)], 2.6]])] });
  astronaut(p, seat(-13, true)); astronaut(p, seat(7, false));
  wheel(-23, -10, 10, dust[4]); wheel(21, -10, 10, dust[4]);
  for (const u of [-23, 21]) part(p, (l) => l.line([R(u - 9, -1), R(u - 5, 3), R(u + 5, 3), R(u + 9, -1)], coral, 2), ink);
  part(p, (l) => l.oval(...R(35, 2), 2, 2, warm), ink);
  return p;
};
