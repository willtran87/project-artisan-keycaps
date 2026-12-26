// Gives any sculpt a real underside: a hollow with a stem standing in it.
// The hollow is cut from the sculpt's own shape and keeps a wall of resin all
// round, so it works for every sculpt without modelling each one by hand.
//
// One unit is 9 mm. See stems.js for which caps get which stem.

import { clamp, paint, rect, smax } from './sdf.js';

const { abs, hypot, max, min } = Math;

const ROOF = 0.62;                    // how far up the hollow goes, if there is room

// A stem is a round post of radius `r` that starts at height `foot`, with `hole`
// cut out of it: a 2D distance across the post at height z, up to `depth`.

/** Cherry MX: a solid post with a cross in it, 4.1 mm by 1.26 mm and 4.1 mm deep. */
const MX = {
  r: 0.306, foot: 0.05, depth: 0.46,
  hole: (x, y) => min(rect(x, y, 0.228, 0.07, 0.015), rect(x, y, 0.07, 0.228, 0.015)),
};

/**
 * Topre: a tube slit front and back, 5.6 mm across with a 3.75 mm bore, that
 * reaches 1 mm below the rim. The slits are 1.15 mm wide and open out to 2 mm
 * further in. Sizes from Z-Butt, the stem moulds that makers cast with:
 * github.com/yatara-cc/z-butt-openscad
 */
const TOPRE = {
  r: 0.311, foot: -0.111, depth: ROOF - 0.02,
  hole: (x, y, z) => min(hypot(x, y) - 0.208, max(abs(x) - 0.064 - 0.047 * clamp((z - 0.17) / 0.35), hypot(x, y) - 0.34)),
};

const STEM = { mx: MX, topre: TOPRE };

/**
 * A cap of 2u or more also stands on a stabiliser, which keeps it level when you press one end. It has a
 * stem like the switch's on either side: 23.8 mm apart up to 2.75u, and further for a space bar. That is
 * Cherry's way. Topre's stabilisers clip in differently, and nobody has shown that side of a wide one.
 */
const APART = [[2, 23.8], [3, 38.1], [6, 95.25], [6.25, 100], [7, 114.3]];
const stabiliser = (u) => (u < 2 ? 0 : APART.filter(([w]) => w <= u).pop()[1] / 18);

// WALL is the thinnest the resin gets. Below FLOOR the open rim itself would
// count as a wall, so the shape at that height stands in for everything under it.
const THICK = { WALL: 0.15, FLOOR: 0.22 };
const THIN = { WALL: 0.085, FLOOR: 0.13 };   // for a scene standing on a low plate

const solids = new Map();

/** The same sculpt with an underside. Colorways can finish `inside` and `stem`. */
export function solid(id, sculpt, stem = 'mx') {
  const key = `${id}/${stem}`;
  if (!solids.has(key)) solids.set(key, hollow(sculpt, STEM[stem], stem === 'mx' ? stabiliser(sculpt.u ?? 1) : 0));
  return solids.get(key);
}

function hollow(sculpt, { r, foot, depth, hole }, beside) {
  const outer = sculpt.map, { half = 1 } = sculpt, long = half - 1;

  // Some shapes, such as cars, hang a little above the desk. Start where the resin does.
  let base = 0;
  while (base < 0.4 && outer(0.2, 0.2, base + 0.03) > 0) base += 0.02;
  if (base >= 0.4) base = 0;
  const roomy = ({ WALL, FLOOR }) => outer(0.45, 0, base + FLOOR) < -WALL - 0.02 && outer(-0.45, 0, base + FLOOR) < -WALL - 0.02;
  const { WALL, FLOOR } = roomy(THICK) ? THICK : THIN;
  const INSIDE = sculpt.mats.length, POST = INSIDE + 1, SLIT = INSIDE + 2;

  const map = (x, y, height) => {
    const z = height - base;
    if (z > ROOF + 0.2 || max(x, -x) > 1.2 + long || max(y, -y) > 1.2) return max(outer(x, y, height), -height);

    // How deep in the resin this spot is, ignoring the open bottom.
    const deep = outer(x, y, max(z, FLOOR) + base);
    const skin = max(z < FLOOR ? outer(x, y, height) : deep, -height);

    const w = 0.8 - 0.2 * z;
    const room = smax(smax(rect(x, y - 0.04 * z, w + long, w, 0.14) * 0.97, z - ROOF, 0.12), deep + WALL, 0.05);
    const p = beside && abs(x) > beside / 2 ? abs(x) - beside : x;       // from the nearest of its stems
    const across = hypot(p, y) - r, post = smax(across, foot - z, 0.03);
    const cavity = smax(room, -post, 0.04);
    const slot = max(hole(p, y, z), z - depth, deep + WALL / 2);

    let d = max(skin, -cavity, -slot);
    if (d > skin) paint(-1, -slot > -cavity ? SLIT : across < 0.02 ? POST : INSIDE);
    // The part of the stem that sticks out below the rim.
    if (foot < 0) {
      const tip = max(post, z - 0.1), end = max(tip, -slot);
      if (end < d) { d = end; paint(-1, -slot > tip ? SLIT : POST); }
    }
    return d;
  };

  return {
    maker: sculpt.maker, name: sculpt.name, half, map, step: min(sculpt.step ?? 0.85, 0.85),
    mats: [...sculpt.mats, 'inside', 'stem', 'slot'],
    fallback: { ...sculpt.fallback, inside: 'body', stem: 'inside', slot: 'stem' },
    defaults: sculpt.defaults,
    inner: INSIDE,
  };
}
