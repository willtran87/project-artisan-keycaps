// What a venue's floor plan means: where things are on the picture, where people stand,
// and how to walk from one place to another. The plans are in venues.js. tools/hall.mjs
// models a venue from this and src/meetup/hall/hall.js moves people around in it. No DOM in here.
//
// A direction is one of N (to the back wall), E, S (to the viewer) and W.

import { EVENT, VENUES } from './venues.js';

const { sin, cos, round, floor, ceil, abs, min, max, hypot } = Math;

export const YAW = 0.45, TIP = 0.5, SCALE = 50;                      // where everything is seen from, and how many art pixels a metre is
const ce = cos(TIP), se = sin(TIP), cy = cos(YAW), sy = sin(YAW);
export const C = [sy * ce, -cy * ce, se], R = [cy, sy, 0], U = [-sy * se, cy * se, ce];             // towards the viewer, right and up
export const LEAST = [700, 360];                                     // no picture is smaller than the biggest window on it

export const TOP = 0.62;                                             // height of a table
/** What a keyboard lies on: a mat on a sloping stand, so that it can be seen from the front. Half its width, its depth along the slope, and the slope. */
export const SLAB = { w: 0.62, d: 0.5, tilt: 0.5 };
export const DOOR = { half: 0.45, tall: 1.55 };
// How near things are is saved as one byte: from so many metres behind the middle, in steps. This one is for people.
export const PERSON = { from: -0.7, span: 2.2 };
const DEPTH = 0.36, APART = 0.66, BODY = 0.2, CELL = 0.2;            // half a table's depth, how far its keyboards are from its middle, how much room a person takes up, and the grid they walk on
/** How much room things take up that don't say so themselves. Round ones have `r`. */
const SIZES = { sofa: { d: 0.36 }, chair: { w: 0.2, d: 0.2 }, parcels: { w: 0.4, d: 0.36 }, plant: { r: 0.35 }, tree: { r: 0.36 }, streetlamp: { r: 0.28 }, column: { r: 0.4 }, globe: { r: 0.42 }, cat: { r: 0.3 }, chairs: { w: 0.36, d: 0.34 },
  stool: { w: 0.17, d: 0.17 }, washer: { w: 0.36, d: 0.34 }, hamper: { r: 0.36 }, speaker: { w: 0.28, d: 0.24 }, crates: { w: 0.3, d: 0.26 }, drill: { r: 0.4 }, arm: { r: 0.44 }, jukebox: { w: 0.36, d: 0.26 }, tower: { r: 0.88 }, firepit: { r: 0.52 }, scope: { r: 0.3 }, mast: { r: 0.16 },
  palm: { r: 0.42 }, hut: { w: 0.46, d: 0.42 }, jelly: { r: 0.44 }, pendulum: { r: 0.85 }, clockpost: { r: 0.3 },
  cattree: { r: 0.5 }, belt: { w: 0.42, d: 1.3 }, cage: { w: 0.38, d: 0.32 }, pillarbox: { r: 0.3 }, sacks: { r: 0.46 }, gallopers: { r: 1.35 }, floss: { w: 0.34, d: 0.5 }, balloons: { r: 0.26 },
  tyres: { r: 0.38 }, trunk: { r: 0.62 }, stump: { r: 0.3 }, telescope: { r: 1.0 }, orrery: { r: 0.5 }, highchair: { r: 0.46 }, floats: { r: 0.62 }, fir: { r: 0.45 }, well: { r: 0.85 }, barrels: { r: 0.48 }, ghostlight: { r: 0.24 }, spotlight: { r: 0.26 }, funnel: { r: 0.72 }, hottub: { r: 0.95 }, drums: { r: 0.62 }, pressure: { r: 0.36 }, mic: { r: 0.26 }, guitar: { r: 0.24 } };
const BARS = ['counter', 'bar', 'deck'];                             // somebody works behind these, and nobody else goes there
const SEATS = { S: [0, -0.02], N: [0, 0.02], E: [0.02, 0], W: [-0.02, 0] };
export const facing = (dx, dy) => (abs(dx) >= abs(dy) ? (dx > 0 ? 'E' : 'W') : dy > 0 ? 'N' : 'S');
const neat = (v) => round(v * 100) / 100;

/**
 * The outline of a floor. Most are rectangles. `round` is how round the corners are: one number for
 * all of them, or [back left, back right, front right, front left]. `cut` is the inner corner of an L,
 * which has nothing to the left of it and behind it. `past` is how far outside the floor a place is, and
 * less than 0 inside. `back` is where the back wall is behind a place.
 */
export function outline({ hall: [X, Y], round: r = 0, cut }) {
  const [bl, br, fr, fl] = typeof r === 'number' ? [r, r, r, r] : r, corner = (x, y) => (y > 0 ? (x < 0 ? bl : br) : x < 0 ? fl : fr);
  const past = (x, y) => {
    const q = corner(x, y), a = abs(x) - X + q, b = abs(y) - Y + q, d = hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - q;
    return cut ? max(d, min(cut[0] - x, y - cut[1])) : d;
  };
  const back = (x) => { if (cut && x < cut[0]) return cut[1]; const q = corner(x, 1), a = max(0, abs(x) - X + q); return Y - q + Math.sqrt(max(0, q * q - a * a)); };
  /** How far along the wall a place is: 0 in the middle of the back, less towards the door. A corner counts as long as it is. */
  const wallOf = (x, y) => {
    if (br && x > X - br && y > Y - br) return X - br + br * Math.atan2(x - X + br, y - Y + br);
    if (bl && x < bl - X && y > Y - bl) return bl - X - bl * Math.atan2(bl - X - x, y - Y + bl);
    if (x > X - br && X - x < Y - y) return X - br + (br * Math.PI) / 2 + Y - br - y;
    if (x + X >= Y - y) return x;
    const from = bl - X - (bl * Math.PI) / 2;
    return y >= fl - Y ? from - (Y - bl - y) : from - (2 * Y - bl - fl) - fl * Math.atan2(fl - Y - y, fl - X - x);
  };
  /** And back: the place `u` along the wall, `out` metres outside it. */
  const alongWall = (u, out = 0) => {
    if (cut && u < cut[0]) return [u, cut[1] + out];
    if (br && u > X - br) { const a = (u - X + br) / br; return a <= Math.PI / 2 ? [X - br + (br + out) * sin(a), Y - br + (br + out) * cos(a)] : [X + out, Y - br - (u - X + br - (br * Math.PI) / 2)]; }
    if (u >= bl - X) return [u, Y + out];
    const a = bl ? (bl - X - u) / bl : 9;
    if (bl && a <= Math.PI / 2) return [bl - X - (bl + out) * sin(a), Y - bl + (bl + out) * cos(a)];
    const down = bl - X - u - (bl * Math.PI) / 2, flat = 2 * Y - bl - fl, c = fl ? (down - flat) / fl : 0;
    return down <= flat || !fl ? [-X - out, Y - bl - down] : [fl - X - (fl + out) * cos(c), fl - Y - (fl + out) * sin(c)];
  };
  return { X, Y, corners: [bl, br, fr, fl], rounded: bl + br + fr + fl > 0, plain: !cut && bl + br + fr + fl === 0, cut, corner, past, back, wallOf, alongWall };
}
/** How far from the middle of the picture an outline goes, across and up it. */
const spread = ({ X, Y, corners }) => {
  let wide = 0, high = 0;
  [[-1, 1], [1, 1], [1, -1], [-1, -1]].forEach(([sx, sy_], i) => { for (let k = 0; k <= 24; k++) { const a = (k / 24) * (Math.PI / 2), q = corners[i], x = sx * (X - q + q * cos(a)), y = sy_ * (Y - q + q * sin(a)); wide = max(wide, abs(x * cy + y * sy)); high = max(high, abs(y * cy - x * sy)); } });
  return [wide, high];
};

/** Where somebody on skates is, `s` of the way round from 0 to 1: [x, y, direction]. They go round to the left, as you do. `by` is how far outside the others they are. */
export function lapAt([mx, my, w, d], s, by = 0) {
  const r = d + by, flat = 2 * (w - d), bend = Math.PI * r;
  let go = (((s % 1) + 1) % 1) * 2 * (flat + bend), side = 1;
  if (go >= flat + bend) { go -= flat + bend; side = -1; }
  if (go < flat) return [mx + side * (go - flat / 2), my - side * r, side > 0 ? 'E' : 'W'];
  const a = (go - flat) / r;
  return [mx + side * (flat / 2 + r * sin(a)), my - side * r * cos(a), facing(side * cos(a), side * sin(a))];
}

const plans = {};
/** Everything there is to know about a venue. */
export const planOf = (id) => (plans[id] ??= draw(id, VENUES[id]));

function draw(id, venue) {
  const [X, Y, tall] = venue.hall, shape = outline(venue), [WX, WY] = shape.rounded ? spread(shape) : [X * cy + Y * sy, X * sy + Y * cy], door = { y: venue.door, ...DOOR }, { tables: T, chats, lamps, plays = [], browse = [], drinks = [], staff = [] } = venue;

  // --- the picture ---
  const view = { yaw: YAW, elevation: TIP, scale: SCALE, w: max(LEAST[0], 2 * ceil(WX * SCALE + 6)), h: max(LEAST[1], 2 * ceil((WY * se + (tall * ce) / 2) * SCALE + 6)), at: [0, 0, tall / 2 - 0.07] };
  const [ax, ay, az] = view.at, far = X * sy * ce + Y * cy * ce + 0.7, deep = { from: -far, span: 2 * far };
  /** Where a point is on the picture, and how near it is. */
  const project = (x, y, z = 0) => { const a = x - ax, b = y - ay, c = z - az; return [view.w / 2 + (a * R[0] + b * R[1]) * SCALE, view.h / 2 - (a * U[0] + b * U[1] + c * U[2]) * SCALE]; };
  const nearness = (x, y, z = 0) => (x - ax) * C[0] + (y - ay) * C[1] + (z - az) * C[2];
  /** The stop whose table is at this point of the picture, if there is one: its top, or the cloth down its front. */
  const tableAt = (px, py) => {
    for (let z = 0.8; z > 0; z -= 0.04) {
      const [x, y] = floorAt(px, py + SCALE * z * U[2]), t = tables.find((o) => z <= o.top + 0.02 && (o.dressed || z > o.top - 0.08) && Math.abs(x - o.x) < o.w && Math.abs(y - o.y) < o.d);
      if (t) return stops.filter((s) => s.table === t.id).reduce((a, b) => (Math.abs(b.at[0] - x) < Math.abs(a.at[0] - x) ? b : a)).id;
    }
    return null;
  };
  /** The place on the floor under a point of the picture. */
  const floorAt = (px, py) => { const a = (px - view.w / 2) / SCALE, v = ((view.h / 2 - py) / SCALE + az * ce) / se; return [a * cy - v * sy + ax, a * sy + v * cy + ay]; };
  /**
   * The part of the picture to show in a window `w` by `h`, with a place in the middle of it. A wide
   * window looks up from there instead, so that what hangs on the back wall is in it from the door.
   */
  const frameOn = ([x, y], w, h) => {
    const p = project(x, y, 0.7);
    return [w, h].map((size, i) => {
      const all = [view.w, view.h][i], from = i && w > h ? p[1] - size * 0.66 : p[i] + max(-size * 0.22, min(size * 0.22, (all / 2 - p[i]) * 0.3)) - size / 2;
      return size >= all ? round((all - size) / 2) : round(max(0, min(all - size, from)));
    });
  };

  // --- what stands on the floor ---
  const table = (name, [x, y], more) => ({ id: name, x, y, w: 0.95, d: 0.32, top: TOP, ...more }), letter = (i) => String.fromCharCode(97 + i);
  const podium = { star: [1.16, 0.76, 0.34, 0.8], second: [1.05, 0.7, 0.32, 0.56], third: [1.05, 0.7, 0.32, 0.5] }, stands = Object.keys(podium).filter((k) => T[k]);
  const makers = T.makers.map((at, i) => table(`maker${'ABC'[i]}`, at, { dressed: true, for: 'stall', kind: 'maker' })), longs = T.long.map((at, i) => table(letter(i), at, { w: 1.35, d: DEPTH, for: 'long' })), solos = T.solo.map((at, i) => table(letter(longs.length + i), at, { w: 0.7, d: DEPTH, for: 'solo' }));
  const tables = [...makers, ...(T.switches ? [table('switches', T.switches, { dressed: true, for: 'stall', kind: 'switches' })] : []), ...(T.pour ? [table('pour', T.pour, { w: 1.2, d: 0.34, dressed: true, for: 'stall', kind: 'pour' })] : []), ...Object.keys(EVENT).filter((id) => T[id]).map((id) => table(id, T[id], { ...EVENT[id], dressed: true, for: 'stall', kind: id })), ...(T.raffle ? [table('raffle', T.raffle, { w: 0.78, d: 0.3, dressed: true, for: 'stall', kind: 'raffle' })] : []), ...stands.map((k) => table(k, T[k], { w: podium[k][1], d: podium[k][2], top: podium[k][3], dressed: true, for: 'podium' })), ...longs, ...solos, table('you', T.you, { w: 0.85, d: DEPTH, for: 'you' })];
  const props = venue.props.map(([kind, x, y, more]) => { const p = { kind, x, y, ...SIZES[kind], ...more }; return kind === 'sofa' && 'EW'.includes(p.dir) ? { ...p, w: p.d, d: p.w } : p; });

  /**
   * Everything you can take a closer look at. `at` is where it is, `host` where whoever
   * brought it stands and `you` where you go to look: [x, y, direction]. A keyboard has
   * a `size`, compared with the ones on the long tables.
   */
  let n = 0;
  const spot = (t, dx, more) => ({ table: t.id, at: [t.x + dx, t.y, t.top], host: [t.x + dx, t.y + t.d + 0.28, 'S'], you: [neat(t.x + dx + (t.for === 'long' ? 0.15 : 0)), neat(t.y - t.d - (t.for === 'podium' ? 0.4 : 0.34)), 'N'], ...more });
  const stops = tables.flatMap((t) => {
    if (t.id === 'you') return [{ ...spot(t, 0, { id: 'you', kind: 'board', size: 1.12 }), host: undefined, you: [t.x, neat(t.y + t.d + 0.28), 'S'] }];
    if (t.for === 'stall') return [spot(t, 0, { id: t.id, kind: t.kind, at: [t.x, t.y, TOP + 0.1] })];
    if (t.for === 'podium') return [spot(t, 0, { id: t.id, kind: 'board', size: podium[t.id][0] })];
    return (t.for === 'long' ? [-APART, APART] : [0]).map((dx) => spot(t, dx, { id: `board${++n}`, kind: 'board', size: 1 }));
  });
  stops.unshift(...stops.splice(stops.findIndex((s) => s.id === 'you'), 1));
  const boards = stops.filter((s) => s.kind === 'board'), hosts = stops.filter((s) => s.host).map((s) => s.host);

  // --- where people can walk ---
  const solid = [...tables, ...props.filter((p) => p.w)], round_ = props.filter((p) => p.r), wall = tables.filter((t) => t.for === 'stall' || t.for === 'podium').filter((t) => shape.back(t.x) - t.y < 1.7);
  const inside = (x, y, o, by) => abs(x - o.x) < o.w + by && abs(y - o.y) < o.d + by;
  /** Can somebody stand here? */
  const open = (x, y) => {
    if (x < -X + BODY) return abs(y - door.y) < door.half - 0.1 && x > -X - 0.31;
    if (x > X - BODY || abs(y) > Y - 0.12 || (!shape.plain && shape.past(x, y) > -0.16)) return false;
    if (hosts.some(([a, b]) => hypot(x - a, y - b) < 0.24) || solid.some((t) => inside(x, y, t, BODY)) || round_.some((o) => hypot(x - o.x, y - o.y) < o.r)) return false;
    return !wall.some((t) => y > t.y && abs(x - t.x) < t.w + 0.3) && !props.some((p) => BARS.includes(p.kind) && y > p.y && abs(x - p.x) < p.w + 0.3);   // nobody goes behind the stalls
  };
  const X0 = -neat(X) - 0.3, Y0 = -neat(Y) + 0.2, WIDE = ceil((2 * X + 0.3) / CELL) + 1, LONG = ceil((2 * Y - 0.2) / CELL) + 1, at = (i, j) => [X0 + i * CELL, Y0 + j * CELL];
  const free = Uint8Array.from({ length: WIDE * LONG }, (_, k) => +open(...at(k % WIDE, floor(k / WIDE))));
  /** The nearest cell somebody can stand in. */
  const cellBy = (x, y) => { let best = -1, least = Infinity; for (let k = 0; k < free.length; k++) if (free[k]) { const [a, b] = at(k % WIDE, floor(k / WIDE)), d = hypot(a - x, b - y); if (d < least) { least = d; best = k; } } return best; };
  // A gap that nobody can get to from the door is no place to walk to.
  const reached = new Uint8Array(free.length), todo = [cellBy(-X + 1, door.y)];
  while (todo.length) { const k = todo.pop(), i = k % WIDE; if (!free[k] || reached[k]) continue; reached[k] = 1; todo.push(k + WIDE, k - WIDE, ...(i ? [k - 1] : []), ...(i < WIDE - 1 ? [k + 1] : [])); }
  free.set(reached);
  const clear = ([px, py], [qx, qy]) => {
    const steps = ceil(hypot(qx - px, qy - py) / 0.05);
    for (let i = 1; i < steps; i++) { const x = px + ((qx - px) * i) / steps, y = py + ((qy - py) * i) / steps; if (solid.some((t) => inside(x, y, t, 0.12)) || hosts.some(([p, q]) => hypot(x - p, y - q) < 0.15)) return false; }
    return true;
  };
  /** From one place to another along one direction and then the other, if there is room to. */
  const joint = ([px, py], [qx, qy]) => {
    if (abs(px - qx) < 0.02 || abs(py - qy) < 0.02) return clear([px, py], [qx, qy]) ? [[qx, qy]] : null;
    const ways = [[qx, py], [px, qy]];
    if (abs(qy - py) > abs(qx - px)) ways.reverse();
    const corner = ways.find((c) => clear([px, py], c) && clear(c, [qx, qy]));
    return corner ? [corner, [qx, qy]] : null;
  };
  const STEPS = [[1, 0], [0, 1], [-1, 0], [0, -1]], STEP = 5, TURN = 7;
  /**
   * The way from one place to another, as corners to walk to in turn. People walk
   * along the walls' directions, and would rather not turn.
   */
  const route = ([x0, y0], [x1, y1]) => {
    const from = cellBy(x0, y0), to = cellBy(x1, y1), cost = new Int32Array(free.length * 4).fill(1e9), came = new Int32Array(free.length * 4).fill(-1);
    // Costs are small whole numbers, so everything that costs the same waits in the same list.
    const waiting = [[]];
    for (let d = 0; d < 4; d++) { cost[from * 4 + d] = 0; waiting[0].push(from * 4 + d); }
    let end = -1;
    for (let c = 0; c < waiting.length && end < 0; c++) for (const node of waiting[c] ?? []) {
      const k = floor(node / 4), d = node % 4;
      if (k === to) { end = node; break; }
      if (c > cost[node]) continue;
      for (let turn = 0; turn < 4; turn++) {
        const i = (k % WIDE) + STEPS[turn][0], j = floor(k / WIDE) + STEPS[turn][1], q = j * WIDE + i;
        if (i < 0 || j < 0 || i >= WIDE || j >= LONG || !free[q]) continue;
        const total = c + STEP + (turn === d ? 0 : TURN);
        if (total < cost[q * 4 + turn]) { cost[q * 4 + turn] = total; came[q * 4 + turn] = node; (waiting[total] ??= []).push(q * 4 + turn); }
      }
    }
    const cells = [];
    for (let k = end; k >= 0; k = came[k]) cells.unshift(floor(k / 4));
    // Only the corners matter. The ends are the exact places, not the middles of their cells.
    const corners = cells.filter((k, i) => i === 0 || i === cells.length - 1 || k - cells[i - 1] !== cells[i + 1] - k), way = corners.map((k) => at(k % WIDE, floor(k / WIDE)).map((v) => round(v * 1000) / 1000));
    // Go straight for the exact place from the last corner if nothing is in the way, and from the last cell if something is.
    const before = [[x0, y0], ...way.slice(1, -1)], last = joint(before.at(-1), [x1, y1]);
    return [...before.slice(1), ...(last ?? [way.at(-1), ...(joint(way.at(-1), [x1, y1]) ?? [[x1, y1]])])];
  };
  const nearestOpen = (x, y) => { const k = cellBy(x, y); return at(k % WIDE, floor(k / WIDE)); };

  // --- where people stop ---
  /** Where people stand to look at a table: from the front, from both ends, and from between the two hosts of a long one. */
  const round_table = (t) => (t.for === 'stall' ? [-0.52, 0.52].map((s) => [t.x + s, t.y - t.d - 0.34, 'N'])
    : t.for === 'podium' ? [[t.x - 0.5, t.y - t.d - 0.62, 'N'], [t.x + 0.42, t.y - t.d - 0.8, 'N']]
      : [[t.x + (t.for === 'long' ? 0.34 : 0.1), t.y - t.d - 0.36, 'N'], [t.x - t.w - 0.27, t.y, 'E'], [t.x + t.w + 0.27, t.y, 'W'], ...(t.for === 'long' ? [[t.x, t.y + t.d + 0.3, 'S']] : [])]);
  const places = [
    ...tables.filter((t) => t.id !== 'you').flatMap((t) => round_table(t).map((p) => ({ at: p.map((v) => (typeof v === 'number' ? neat(v) : v)), kind: t.for === 'stall' ? t.kind : t.for === 'podium' ? 'star' : 'board', table: t.id }))),
    ...props.filter((p) => p.kind === 'counter').flatMap((p) => [-1.1, -0.45, 0.2].map((s) => ({ at: [neat(p.x + s), neat(p.y - p.d - 0.32), 'N'], kind: 'coffee' }))),
    ...props.filter((p) => p.kind === 'urn').flatMap((p) => [-0.6, 0, 0.6].map((s) => ({ at: [neat(p.x + 0.52), neat(p.y + s), 'W'], kind: 'coffee' }))),
    ...props.filter((p) => p.kind === 'shelf').flatMap((p) => [{ at: [neat(p.x + 0.12), neat(p.y - p.d - 0.32), 'N'], kind: 'shelf' }]),
    ...plays.map((p) => ({ at: p, kind: 'play' })), ...browse.map((p) => ({ at: p, kind: 'shelf' })), ...drinks.map((p) => ({ at: p, kind: 'coffee' })),
    ...chats.flatMap(([x, y, three], group) => [[neat(x - 0.28), y, 'E'], [neat(x + 0.28), y, 'W'], ...(three ? [[x, neat(y + 0.42), 'S']] : [])].map((p) => ({ at: p, kind: 'chat', group }))),
  ].filter((p) => open(...p.at));
  // Somebody posing beside the best keyboard, for the people taking pictures of it.
  const show = tables.filter((t) => t.for === 'podium'), ends = [[min(...show.map((t) => t.x - t.w)) - 0.42, show[0].y - 0.25, 'S'], [max(...show.map((t) => t.x + t.w)) + 0.42, show[0].y - 0.25, 'S']];
  const pose = ends.find((p) => open(...p));
  if (pose) places.push({ at: [neat(pose[0]), neat(pose[1]), 'S'], kind: 'pose' });
  /** Where people are sitting all evening: [x, y, direction], and what they are up to. */
  const seats = props.flatMap((p, group) => {
    const [ox, oy] = SEATS[p.dir] ?? [0, 0], half = max(p.w ?? 0, p.d ?? 0), row = (list) => list.map((s) => ({ at: 'EW'.includes(p.dir) ? [neat(p.x + ox), neat(p.y + s), p.dir] : [neat(p.x + s), neat(p.y + oy), p.dir], group, kind: p.kind, plays: p.plays }));
    return p.kind === 'chair' || p.kind === 'stool' ? row([0]) : p.kind === 'sofa' ? row(half > 0.8 ? [-0.58, 0, 0.58] : [-0.32, 0.32]) : p.kind === 'bench' ? row([-0.32, 0.32]) : [];
  });

  /** Where people stand to see your board, best places first. */
  const crowd = [[0, -0.7, 'N'], [0.45, -0.7, 'N'], [-0.45, -0.7, 'N'], [-1.15, 0, 'E'], [1.15, 0, 'W'], [-1.15, 0.5, 'E'], [1.15, 0.5, 'W'], [0.22, -1.1, 'N'], [-0.25, -1.1, 'N'], [0.7, -1.1, 'N'], [-0.72, -1.1, 'N'], [1.55, -0.35, 'W'], [-1.55, -0.35, 'E'], [1.6, 0.3, 'W'], [-1.6, 0.3, 'E'], [0, -1.5, 'N'], [0.5, -1.5, 'N'], [-0.5, -1.5, 'N']]
    .map(([x, y, dir]) => [neat(T.you[0] + x), neat(T.you[1] + y), dir]).filter((p) => open(...p));
  return {
    id, venue, view, deep, hall: { x: X, y: Y, tall }, shape, door, tables, props, stops, boards, places, seats, crowd, lamps,
    entry: [neat(-X - 0.25), door.y, 'E'], inside: [neat(-X + 1), door.y, 'E'],                  // just outside the door, and just inside it
    staff: [...props.filter((p) => p.kind === 'counter' || p.kind === 'deck').map((p) => [neat(p.x + 0.35), neat(p.y + p.d + 0.3), 'S']), ...staff],
    project, nearness, floorAt, tableAt, frameOn, open, nearestOpen, route, stopAt: (stop) => stops.find((s) => s.id === stop),
    grid: { free, wide: WIDE, long: LONG, at },
  };
}

/**
 * Where the name of something goes in a window `W` by `H`, so that all of it can be read: the middle of it, and its top.
 * It goes below the thing, or above it if there is no room. `taken` are the boxes [left, top, right, bottom] that are over
 * the picture. A name moves to the side of those, or if it is too long for that, under or over them.
 */
export function labelAt([x, below, above], [wide, high], [W, H], taken) {
  const half = wide / 2, lowest = H - high - 4;
  let to = max(half + 4, min(W - half - 4, x)), top = max(4, below <= lowest ? below : min(lowest, above));
  for (const [l, t, r, u] of taken) if (to + half > l - 6 && to - half < r + 6 && top + high > t - 6 && top < u + 6) {
    const side = l > W - r ? l - half - 10 : r + half + 10;
    if (side - half >= 4 && side + half <= W - 4) to = side; else top = u + 10 <= lowest ? u + 10 : max(4, t - high - 10);
  }
  return [to, top];
}
