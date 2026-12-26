// Our own: one key so heavy that space sags under it, and two people trying to get it out.
import { Pic, bands } from '../kit.mjs';
import { part, stars } from '../bits.mjs';

export const shows = 'A heavy Esc key sunk in a sheet of space, planets rolling round it and two astronauts hauling on a rope.';

const ink = '#070707', white = '#f2f2f2', g = ['#0c0c0c', '#121212', '#1e1e1e', '#2d2d2d', '#3d3d3d', '#525252', '#727272', '#939393', '#b4b4b4', '#d3d3d3'];
const { hypot, cos, sin, round, max, min, floor } = Math;

// Space as a sheet: how deep it sags at a place, and where that place is on the mat.
const WX = 4.8, WZ = 7.4, sag = (x, z) => -4.4 / (1 + (hypot(x - WX, z - WZ) / 2.5) ** 3), at = (x, z, up = 0) => { const k = 112 / (z + 6); return [120 + x * k, -12 + (9 - sag(x, z) - up) * k]; };

/** Somebody in a space suit, by their joints. `limbs` are [far or near, wide, points]. */
function astronaut(p, { limbs, hip, chest, head, look, pack }) {
  const limb = ([, wide, pts, tip], c, low) => { const l = part(p, (l) => l.line(pts, c, wide), ink); l.each((v, x, y) => (v === ink ? v : l.get(x, y + 1) === ink || l.get(x, y + 2) === ink ? low : v)); p.put(l); if (tip) part(p, (l) => l.oval(...pts.at(-1), tip, tip * 0.8, g[5]).oval(pts.at(-1)[0] - 1, pts.at(-1)[1] - 1, tip * 0.4, tip * 0.3, g[6]), ink); };
  limbs.filter((l) => l[0] === 'far').forEach((l) => limb(l, g[7], g[6]));
  part(p, (l) => l.line(pack, g[6], 11).each((c, x, y) => (x < pack[0][0] + (y - pack[0][1]) * 0.3 - 2 ? g[8] : y < pack[0][1] - 2 ? g[7] : c)), ink);
  const body = part(p, (l) => l.line([hip, chest], white, [13, 15]), ink);
  body.each((c, x, y) => (c === ink ? c : body.get(x + 1, y) === ink || body.get(x + 3, y) === ink || body.get(x, y + 2) === ink ? g[8] : c)); p.put(body);
  p.rect(chest[0], chest[1] + 2, 7, 5, g[5]).rect(chest[0] + 1, chest[1] + 3, 2, 1, white).rect(chest[0] + 4, chest[1] + 3, 1, 1, white).rect(chest[0] + 1, chest[1] + 5, 4, 1, g[7]);
  const bowl = part(p, (l) => l.oval(...head, 9.5, 9, white), ink);
  bowl.each((c, x, y) => (c === ink ? c : x + y > head[0] + head[1] + 9 ? g[8] : c)); p.put(bowl);
  part(p, (l) => l.oval(head[0] + look * 4, head[1], 5.6, 5.4, g[2]).oval(head[0] + look * 4 + 1, head[1] + 3, 3.4, 1.6, g[4]).rect(head[0] + look * 4 - 3, head[1] - 4, 4, 1, white).rect(head[0] + look * 4 - 4, head[1] - 3, 1, 3, white), ink);
  limbs.filter((l) => l[0] === 'near').forEach((l) => limb(l, white, g[9]));
}
/** A ball lit from the top left, with stripes or holes. */
function ball(p, x, y, r, tones, mark) { const l = part(p, (l) => l.oval(x, y, r, r, tones[1]), ink); mark?.(l); l.each((c, u, v) => { const d = hypot(u - x + r * 0.45, v - y + r * 0.45) / r; return c === ink ? c : d > 1.18 ? tones[3] : d > 0.82 && c !== tones[0] ? tones[2] : d < 0.32 ? tones[0] : c; }); p.put(l); }

export default (w, h) => {
  const p = new Pic(w, h, bands([g[0], g[1], g[2]], (x, y) => y / 40, { soft: 0.6 }));
  stars(p, 210, [g[7], white, g[5]], 8, (x, y) => y < 27);
  // The key, tied up like a parcel. It is drawn once the far side of its hole is there.
  const [kx, ky] = at(WX, WZ - 0.4), K = (u, v) => [kx + u * 21, ky + 4 - v * 38];
  const key = () => {
    part(p, (l) => l.poly([K(-0.66, 1), K(0.66, 1), K(1, 0), K(-1, 0)], g[7]).poly([K(0.66, 1), K(1, 0), K(0.8, 0), K(0.6, 0.45)], g[5]).poly([K(-0.62, 0.45), K(0.62, 0.45), K(0.84, 0), K(-0.84, 0)], g[8]).poly([K(-0.66, 1), K(-0.62, 0.45), K(-0.84, 0), K(-1, 0)], g[9]), ink);
    part(p, (l) => l.poly([K(-0.62, 0.97), K(0.62, 0.97), K(0.66, 0.5), K(-0.66, 0.5)], white).line([K(-0.62, 0.5), K(0.62, 0.5)], g[9], 2), g[7]);
    const E = [round(kx) - 9, round(ky) - 30];
    p.stamp(...E, `
#####............
#................
#.....####..###..
####..#....#.....
#.....####.#.....
#........#.#.....
#####.####..###..`, { '#': ink });
    p.line([K(-0.9, 0.25), K(0.9, 0.25)], ink, 3).line([K(-0.88, 0.25), K(0.88, 0.25)], g[8]).line([K(0.02, 0.48), K(0.02, 0)], ink, 3).line([K(0.02, 0.48), K(0.02, 0)], g[8]);
  };
  // The sheet, from the far end to the near end.
  for (let z = 22; z > -1.5; z -= 1) {
    if (z === 6) key();
    for (let x = -46; x < 46; x += 1) {
      const c = [at(x, z), at(x + 1, z), at(x + 1, z - 1), at(x, z - 1)];
      if (max(...c.map((q) => q[0])) < 0 || min(...c.map((q) => q[0])) > w) continue;
      const dx = sag(x + 1, z - 0.5) - sag(x, z - 0.5), dz = sag(x + 0.5, z) - sag(x + 0.5, z - 1), n = hypot(dx, 1, dz), lit = (dx * 0.62 + 0.62 - dz * -0.45) / n, near = 1 - z / 22;
      const line = g[max(2, min(7, round(2.2 + near * 3.2 + (hypot(x + 0.5 - WX, z - 0.5 - WZ) < 4.4 ? 1.4 : 0))))];
      p.poly(c, g[max(0, min(4, floor(lit * 7 - 3 + near * 0.8)))]).line([c[3], c[0], c[1]], line);
    }
  }
  // Roads that things take round the hole, and the things.
  const road = (r, a, b, c) => { for (let t = a; t < b; t += 0.012) if (floor(t * 9) % 3) p.dot(...at(WX + r * cos(t), WZ + r * sin(t) * 0.98), c); };
  road(3.6, 2.5, 6.6, white); road(6.2, 0.9, 3.3, g[8]);
  const put = (r, t, size, tones, mark) => { const [x, y] = at(WX + r * cos(t), WZ + r * sin(t)); p.oval(x + 2, y + 1, size, size * 0.35, g[0]); ball(p, x, y - size + 1, size, tones, mark && ((l) => mark(l, x, y - size + 1))); return [x, y - size + 1]; };
  // A striped one with a ring, a pocked one, and a small one that is nearly in.
  const [rx, ry] = put(6.2, 0.86, 11, [white, g[9], g[7], g[5]], (l, x, y) => l.each((c, u, v) => (c !== ink && (v - y + (u - x) * 0.3 + 20) % 6 < 2 ? g[7] : c)));
  part(p, (l) => l.ring(rx, ry, 19, 4, g[9], 0.3, 2).each((c, u, v) => ((v - ry) - (u - rx) * 0.3 < 0 && hypot(u - rx, v - ry) < 11.6 ? null : c)), null);
  put(3.6, 6.55, 8, [white, g[8], g[6], g[4]], (l, x, y) => l.oval(x - 2, y - 2, 2, 2, g[6]).oval(x + 3, y + 2, 1.6, 1.6, g[6]).oval(x - 3, y + 4, 1, 1, g[6]));
  put(3.6, 2.45, 5, [white, g[9], g[8], g[6]]);

  // The rope, and the two on the end of it, boots dug in.
  const a = [112, 84], b = K(-0.92, 0.25), man = (i, j) => ({ hip: [70 + i, 90 + j], chest: [62 + i, 76 + j], head: [59 + i, 58 + j], look: 1, pack: [[49 + i, 71 + j], [54 + i, 85 + j]], limbs: [['far', 7, [[72 + i, 90 + j], [84 + i, 93 + j], [91 + i, 103 + j]], 5], ['far', 6, [[66 + i, 73 + j], [76 + i, 79 + j], [87 + i, 77 + j]], 3.6], ['near', 7, [[69 + i, 92 + j], [79 + i, 98 + j], [82 + i, 109 + j]], 5], ['near', 6, [[61 + i, 75 + j], [67 + i, 85 + j], [78 + i, 81 + j]], 3.6]] });
  p.line([[30, 87], [46, 82], [92, 77], a, b], ink, 3).line([[30, 87], [46, 82], [92, 77], a, b], g[9]);
  astronaut(p, man(-41, 4));
  p.line([[46, 81], [79, 80]], ink, 3).line([[46, 81], [79, 80]], g[9]);
  astronaut(p, man(4, 0));
  // The third one, who has the clipboard.
  p.oval(236, 111, 17, 3, g[0]);
  astronaut(p, { hip: [235, 88], chest: [235, 74], head: [232, 56], look: -1, pack: [[248, 71], [248, 86]], limbs: [['far', 7, [[232, 91], [230, 99], [229, 107]], 5], ['far', 6, [[229, 74], [221, 82], [216, 79]], 3.6], ['near', 7, [[238, 92], [240, 100], [240, 109]], 5], ['near', 6, [[241, 74], [245, 84], [237, 87]], 3.6]] });
  part(p, (l) => l.poly([[206, 66], [217, 64], [219, 80], [208, 82]], white).line([[206, 66], [217, 64]], g[7], 2), ink);
  for (const y of [70, 73, 76]) p.line([[209, y + 0.4], [215, y - 0.6]], g[6]);
  return p;
};
