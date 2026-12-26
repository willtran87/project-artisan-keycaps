// The meetups: what is on the tables, and whether everyone can get to them.

import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import * as G from '../src/season/season.js';
import { broughtBy, comingUp, stops } from '../src/meetup/meetup.js';
import { CASES } from '../src/gear/cases.js';
import { LEAST, facing, labelAt, lapAt, planOf } from '../src/meetup/hall/hall-map.js';
import { FIRST_EIGHT, VENUES, tourOf, venueOf } from '../src/meetup/hall/venues.js';
import { alive } from '../src/meetup/hall/hall-life.js';
import { layBoards } from '../src/meetup/hall/hall-boards.js';
import { hallColours } from '../src/meetup/hall/hall-colours.js';
import { lightAt } from '../src/room/room-paint.js';
import { kitFor } from '../src/season/kits.js';
import { KEYSETS } from '../src/gear/keysets/keysets.js';
import { LAYOUTS } from '../src/gear/boards/boards.js';

/** A season that has just got to a meetup. */
function meetup(seed, week) {
  const S = G.newSeason(seed);
  G.openBag(S);
  while (S.week < week) { S.phase = 'meetup'; G.nextWeek(S); }
  S.phase = 'market';
  G.goToMeetup(S);
  return S;
}

test('looking round the meetup changes nothing, and always finds the same tables', () => {
  for (const seed of [1, 42, 777]) for (const week of [1, 4, 8]) {
    const S = meetup(seed, week), before = JSON.stringify(S), first = JSON.stringify(stops(S)), plan = planOf(venueOf(S));
    stops(S, { judged: true });
    assert.equal(JSON.stringify(stops(S)), first);
    assert.equal(JSON.stringify(S), before);
    assert.deepEqual(stops(S).map((s) => s.id), plan.stops.map((s) => s.id));
    for (const s of stops(S)) assert.ok(s.name && (s.id === 'you' || s.line), `${seed}/${week}/${s.id}`);
    // Nobody is there twice, and neither is any cap or any set of keys, but for the plain ones that come with a keyboard.
    const others = stops(S).filter((s) => s.own && s.id !== 'you'), caps = others.flatMap((s) => s.own.caps);
    for (const all of [others.map((s) => s.name), others.map((s) => s.own.keysets[0].id).filter((id) => id !== 'stock'), caps]) assert.equal(new Set(all).size, all.length);
  }
});

test('a season visits eight different places that get bigger, and no two seasons are much alike', () => {
  const orders = new Set(), seen = new Set();
  for (let seed = 1; seed <= 200; seed++) {
    const tour = tourOf(seed);
    assert.equal(tour.length, G.RULES.weeks);
    assert.equal(new Set(tour).size, tour.length, `seed ${seed} goes somewhere twice`);
    assert.deepEqual(tour.map((id) => VENUES[id].size), [1, 1, tour[2] === 'workshop' ? 1 : 2, 2, 2, 3, 3, 4]);
    assert.deepEqual(tourOf(seed), tour);
    orders.add(tour.join()); tour.forEach((id) => seen.add(id));
  }
  assert.ok(orders.size > 190, `only ${orders.size} routes in 200 seasons`);
  assert.deepEqual([...seen].sort(), Object.keys(VENUES).sort());
});

test('a season saved before there were more places keeps the route it had', () => {
  for (const seed of [1, 42, 777, 2024]) {
    const S = meetup(seed, 3), route = tourOf(seed, FIRST_EIGHT);
    assert.deepEqual(S.tour, tourOf(seed));
    delete S.tour;
    G.upgrade(S);
    assert.deepEqual(S.tour, route);
    assert.deepEqual([...route].sort(), [...FIRST_EIGHT].sort());
    assert.equal(venueOf(S), route[2]);
    assert.ok(stops(S).length > 5);
  }
});

test('some of the people at a meetup talk about where they are', () => {
  const lines = Object.values(VENUES).flatMap((v) => v.says);
  assert.equal(new Set(lines).size, lines.length);
  for (const [id, v] of Object.entries(VENUES)) assert.ok(v.about && v.says.length >= 3, id);
  for (const seed of [5, 88, 301]) for (const week of [1, 4, 6, 8]) {
    const S = meetup(seed, week), said = stops(S).filter((s) => s.own && s.id !== 'you').flatMap((s) => s.lines.slice(0, 2));        // somebody new says who they are first
    assert.ok(said.some((l) => VENUES[venueOf(S)].says.includes(l)), `${seed}/${week}`);
    assert.equal(new Set(said).size, said.length);
  }
});

test('what moves at a venue stays in the picture, behind whoever is in front, and still when it should be', () => {
  for (const id of Object.keys(VENUES)) {
    const file = new URL(`../assets/venues/${id}.bin`, import.meta.url);
    if (!existsSync(file)) continue;
    const plan = planOf(id), { w, h } = plan.view, kit = kitFor(3), n = w * h, far = new Float32Array(n).fill(-50), near = new Float32Array(n).fill(1e4);
    // Every other strip of the picture has nothing in it, as it has outside a room.
    const at = (t, deep = far) => { const all = new Uint32Array(n).map((_, k) => ((k % w) % 16 < 8 ? 0 : 0xff112233)); alive({ plan, kit, w, h, x: 0, y: 0, all, deep: deep.slice(), t }); return all; };
    const blank = new Uint32Array(n).map((_, k) => ((k % w) % 16 < 8 ? 0 : 0xff112233)), same = (a, b) => a.every((v, k) => v === b[k]);
    assert.ok(same(at(0), at(0)), `${id} is not still`);
    assert.ok(same(at(4.2, near), blank), `${id} draws over somebody`);
    for (const t of [0, 1.7, 4.2, 61]) assert.ok(at(t).every((v, k) => ((k % w) % 16 < 8 ? v === 0 : v >>> 24 === 255)), `${id} draws outside the room`);
    if (!FIRST_EIGHT.includes(id)) assert.ok(!same(at(1.7), at(4.2)), `nothing moves at ${id}`);
  }
});

test('makers bring what they really raffle next week, or in the first week of the next season', () => {
  for (const seed of [3, 99, 2024]) for (const week of [1, 2, 5, 7, 8]) {
    const S = meetup(seed, week), shown = stops(S).filter((s) => s.kind === 'maker').flatMap((s) => s.drops);
    assert.ok(shown.length > 0);
    G.nextWeek(S);
    G.nextSeason(S);                                                   // after the convention
    for (const d of shown) assert.deepEqual(S.drops.find((x) => x.id === d.id), d);
  }
});

test('the tables do not say how your board went down', () => {
  const S = meetup(5, 3), T = structuredClone(S);
  assert.equal(S.result.passed, false);
  Object.assign(T, { result: { ...S.result, passed: true }, cash: S.cash + G.RULES.prize });
  assert.deepEqual(comingUp(S), comingUp(T));
  assert.ok(comingUp(meetup(5, G.RULES.weeks)).length);
});

test('some keyboards beat what the meetup expects and some do not, and the best one has the lights', () => {
  for (let seed = 1; seed <= 6; seed++) for (const week of [1, 3, 5, 8]) {
    const S = meetup(seed * 31, week), others = stops(S).filter((s) => s.own && s.id !== 'you'), goal = G.target(S), star = others.find((s) => s.star);
    for (const s of others) assert.ok(s.flex === G.scoreBoard(s.own).flex && s.flex <= star.flex && s.flex < goal * 2.4, `${s.flex} for ${goal}`);
    assert.ok(star.flex >= goal && others.some((s) => s.flex < goal), `${seed}/${week}: ${others.map((s) => s.flex)} for ${goal}`);
  }
});

const PLANS = Object.keys(VENUES).map(planOf), placesOf = (P) => [...P.stops.map((s) => s.you), ...P.places.map((p) => p.at), ...P.crowd, P.inside];

test('nobody stands in a table, and every place can be walked to', () => {
  for (const P of PLANS) {
    const places = placesOf(P), solid = [...P.tables, ...P.props.filter((p) => p.w)];
    for (const [x, y] of places) assert.ok(P.open(x, y), `${P.id}: ${x}, ${y}`);
    // From everywhere to a few places, different ones each time.
    [P.entry, ...places].forEach((from, i) => { for (const to of [places[(i * 7 + 3) % places.length], places[(i * 13 + 5) % places.length], places[(i * 29 + 11) % places.length]]) {
      if (from === to) continue;
      let [x, y] = from;
      const way = P.route(from, to);
      assert.deepEqual(way.at(-1), to.slice(0, 2));
      for (const [a, b] of way) {
        const steps = Math.ceil(Math.hypot(a - x, b - y) / 0.05);
        for (let k = 1; k < steps; k++) {
          const p = [x + ((a - x) * k) / steps, y + ((b - y) * k) / steps];
          for (const t of solid) if (Math.abs(p[0] - t.x) <= t.w && Math.abs(p[1] - t.y) <= t.d) assert.fail(`${P.id}: ${from} to ${to} goes through ${t.id ?? t.kind}`);
        }
        [x, y] = [a, b];
      }
    } });
  }
});

test('a room that is round or has a corner missing keeps everything on its floor', () => {
  const odd = PLANS.filter((P) => !P.shape.plain);
  assert.ok(odd.length >= 5);
  for (const P of odd) {
    // All but a fireplace, which is built into the corner.
    for (const t of [...P.tables, ...P.props.filter((p) => p.w && p.kind !== 'hearth')]) for (const [i, j] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) assert.ok(P.shape.past(t.x + i * t.w, t.y + j * t.d) < 0.02, `${P.id}: ${t.id ?? t.kind} is through the wall`);
    if (!P.shape.rounded) continue;
    // There and back along the wall, all the way round from the door.
    const from = P.shape.wallOf(-P.hall.x, P.door.y), to = P.shape.wallOf(P.hall.x, 0);
    for (let k = 0; k <= 60; k++) { const u = from + ((to - from) * k) / 60, [x, y] = P.shape.alongWall(u); assert.ok(Math.abs(P.shape.past(x, y)) < 1e-6 && Math.abs(P.shape.wallOf(x, y) - u) < 1e-6, `${P.id}: ${u} along the wall`); }
  }
});

test('people on skates stay on the ice and look where they are going', () => {
  const rinks = PLANS.filter((P) => P.venue.laps);
  assert.ok(rinks.length);
  for (const P of rinks) {
    const ice = P.props.find((p) => p.kind === 'rink');
    for (const by of [-0.25, 0, 0.3]) for (let s = 0; s < 1; s += 0.01) {
      const [x, y, dir] = lapAt(P.venue.laps, s, by), [a, b] = lapAt(P.venue.laps, s + 1e-4, by), dx = a - x, dy = b - y, end = ice.w - ice.d;
      assert.ok(Math.hypot(Math.max(0, Math.abs(x - ice.x) - end), y - ice.y) < ice.d - 0.1, `${x}, ${y} is off the ice`);
      assert.ok(Math.hypot(dx, dy) < 0.02);
      if (Math.abs(Math.abs(dx) - Math.abs(dy)) > 1e-4) assert.equal(dir, facing(dx, dy));
    }
  }
});

test('every venue has room for everybody who comes', () => {
  for (const P of PLANS) {
    assert.ok(P.places.length > P.venue.guests + 6, P.id);
    assert.ok(P.crowd.length >= 9, P.id);
    assert.equal(new Set(P.stops.map((s) => s.id)).size, P.stops.length);
    assert.ok(P.stopAt('you') && P.stopAt('star') && P.places.some((p) => p.kind === 'pose'), P.id);
    // Two people who are talking face each other.
    for (const p of P.places.filter((q) => q.kind === 'chat' && q.at[2] === 'E')) assert.ok(P.places.some((q) => q.group === p.group && q.at[2] === 'W'), P.id);
  }
});

test('the picture and the floor plan agree', () => {
  for (const P of PLANS) {
    const { view, hall } = P;
    for (const [x, y] of placesOf(P)) {
      const [px, py] = P.project(x, y), back = P.floorAt(px, py);
      assert.ok(Math.hypot(back[0] - x, back[1] - y) < 1e-6);
      assert.ok(px > 0 && px < view.w && py > 0 && py < view.h);
    }
    // Pressing a keyboard, or the cloth down the front of a stall, goes to whoever is there.
    for (const s of P.stops) {
      const t = P.tables.find((o) => o.id === s.table);
      assert.equal(P.tableAt(...P.project(s.at[0], s.at[1], t.top)), s.id, P.id);
      if (t.dressed) assert.equal(P.tableAt(...P.project(s.at[0], t.y - t.d + 0.01, t.top / 2)), s.id, P.id);
    }
    assert.equal(P.tableAt(...P.project(...P.entry)), null);
    // No window looks past the edge of the picture.
    for (const [w, h] of [[206, 272], [700, 318], LEAST]) for (const x of [-hall.x, 0, hall.x]) for (const y of [-hall.y, hall.y]) { const [a, b] = P.frameOn([x, y], w, h); assert.ok(a >= 0 && b >= 0 && a + w <= view.w && b + h <= view.h, P.id); }
  }
});

test('a keyboard on a table has its own keys and artisans on it', () => {
  // A stand seen square on, one pixel for each of its art pixels.
  const w = 200, h = 80, n = w * h, room = { x: 0, y: 0, w, h, ...Object.fromEntries(['mat', 'edge', 'ao', 'key', 'sun', 'lamp', 'glow', 'u', 'v'].map((p) => [p, new Uint8Array(n).fill(p === 'edge' ? 128 : p === 'mat' ? 1 : 200)])) };
  for (let k = 0; k < n; k++) { room.u[k] = ((k % w) + 0.5) / w * 255; room.v[k] = (Math.floor(k / w) + 0.5) / h * 255; }
  const paint = (caps) => { const out = new Uint8ClampedArray(n * 4); layBoards(room, ['none', 'slab0'], [{ layout: LAYOUTS['75'], set: KEYSETS.olivia, shell: '#ffffff', mat: '#0000ff', caps }], lightAt(0.5), out); return out; };
  const bare = paint([]), one = paint(['#00ff00']);
  let changed = 0, colours = new Set();
  for (let k = 0; k < n; k++) { colours.add([0, 1, 2].map((c) => bare[k * 4 + c]).join()); changed += [0, 1, 2].some((c) => bare[k * 4 + c] !== one[k * 4 + c]); assert.equal(bare[k * 4 + 3], 255); }
  assert.ok(colours.size > 8 && changed > 20 && changed < n / 40, `${colours.size} colours, ${changed} changed`);
});

const head = (name) => {
  let file = readFileSync(new URL(`../${name}`, import.meta.url));
  if (file[0] === 0x1f && file[1] === 0x8b) file = gunzipSync(file);
  const size = file.readUInt32LE(0), h = JSON.parse(file.subarray(4, 4 + size));
  assert.equal(file.length - 4 - size, (h.w * h.h + h.sprites.reduce((a, s) => a + s.w * s.h, 0)) * h.planes.length, `${name} is the size it says it is`);
  return h;
};

test('everybody has been drawn in every pose they take', { skip: !existsSync(new URL('../assets/folk.bin', import.meta.url)) }, () => {
  const folk = head('assets/folk.bin'), crowd = head('assets/crowd.bin'), live = ['none', 'sky', 'fairy'];
  for (const P of PLANS) {
    const H = head(`assets/venues/${P.id}.bin`), palette = hallColours(kitFor(1), P.id);
    assert.deepEqual([H.w, H.h], [P.view.w, P.view.h]);
    for (let i = 0; i < P.boards.length; i++) assert.ok(H.mats.includes(`slab${i}`));
    for (const m of H.mats.slice(H.mats.indexOf('signA'))) assert.ok(/^slab/.test(m) || live.includes(m) || palette[m], `${m} has no colour`);
  }
  const code = readFileSync(new URL('../src/meetup/hall/hall.js', import.meta.url), 'utf8'), has = new Set(folk.sprites.map((s) => s.name)), plain = folk.sprites.map((s) => s.name).filter((n) => !n.includes('/')), poses = [...new Set(plain.map((n) => n.split('-')[1]))];
  for (const dir of 'NESW') for (const pose of poses) assert.ok(has.has(`${dir}-${dir === 'N' ? folk.behind[pose] ?? pose : pose}`), `${dir} ${pose}`);
  // Every act in the hall is a pose, or is played with some.
  const [acts, played] = ['ACTS', 'POSES'].map((name) => code.slice(code.indexOf(`const ${name} = {`), code.indexOf('\n};', code.indexOf(`const ${name} = {`))));
  for (const [, act] of acts.matchAll(/'(\w+)'/g)) assert.ok(poses.includes(act) || new RegExp(`\\b${act}: \\(t\\)`).test(played), act);
  for (const [, pose] of played.matchAll(/'(\w+)'/g)) assert.ok(poses.includes(pose), pose);
  // The opening film uses the first three of these.
  for (const mood of ['watch', 'cheer', 'aside', 'down', 'smile', 'wow', 'photo', 'point', 'clapA', 'clapB', 'bored', 'leave']) assert.ok(crowd.sprites.some((s) => s.name === mood), mood);
});

test('the name of a table is whole wherever the table is, and never over the map or the banner', () => {
  // The phone's window with the smallest and the biggest map, and the wide one with its own.
  const windows = [[[412, 544], [[264, 0, 412, 46], [0, 552, 412, 674]]], [[412, 544], [[264, 0, 412, 157], [0, 552, 412, 674]]], [[1400, 636], [[0, 501, 240, 720], [252, 646, 1400, 720]]], [[1400, 720], [[0, 557, 400, 720]]]];
  for (const [[W, H], taken] of windows) for (const wide of [90, 180, 268, 330, 400]) for (let x = 0; x <= W; x += 23) for (let y = 0; y <= H; y += 17) {
    const high = 53, [to, top] = labelAt([x, y + 40, y - high - 40], [wide, high], [W, H], taken), box = [to - wide / 2, top, to + wide / 2, top + high];
    assert.ok(box[0] >= 0 && box[1] >= 0 && box[2] <= W && box[3] <= H, `${wide} wide at ${x}, ${y} of ${W} is cut off: ${box}`);
    assert.ok(!taken.some(([l, t, r, u]) => box[0] < r && box[2] > l && box[1] < u && box[3] > t), `${wide} wide at ${x}, ${y} of ${W} is covered: ${box}`);
  }
});

test('some people have a case with artisans in it, others only have the ones on their keyboard, and nobody has the same case', () => {
  let people = 0, cased = 0;
  const ids = new Set(), fills = [];
  for (let seed = 1; seed <= 5; seed++) for (const week of [1, 2, 4, 6, 8]) {
    const S = meetup(seed * 23, week), others = stops(S).filter((s) => s.own && s.id !== 'you'), mine = others.filter((s) => s.own.case), uids = others.flatMap((s) => s.own.caps.map((c) => c.uid));
    assert.ok(mine.length >= 1 && mine.length < others.length, `${seed}/${week}: ${mine.length} of ${others.length}`);
    assert.equal(new Set(mine.map((s) => s.own.case)).size, mine.length, 'no two the same one');
    assert.equal(new Set(uids).size, uids.length, 'and no cap is in two places');
    for (const { own, flex, name } of others) {
      assert.ok(own.board.some(Boolean), `${name} has an artisan on their keyboard`);
      assert.equal(G.outside(own).length, 0, `${name} has them in the zones, where they count`);
      if (!own.case) { assert.equal(G.inCase(own).length, 0); continue; }
      const kept = G.inCase(own), { places } = CASES[own.case];
      assert.ok(kept.length >= 1 && kept.length <= places && !kept.some((c) => own.board.includes(c.uid)));
      assert.deepEqual(new Set(broughtBy(own).map((c) => c.uid)), new Set(own.caps.map((c) => c.uid)), 'everything they brought is on the table');
      assert.ok(flex > G.scoreBoard({ ...own, case: null }).flex || kept.every((c) => G.presenceOf(c) < 2), 'and it counts');
      ids.add(own.case); fills.push(kept.length / places);
    }
    people += others.length; cased += mine.length;
  }
  assert.ok(cased / people > 0.3 && cased / people < 0.6, `${cased} of ${people}`);
  assert.ok(ids.size > 25, `only ${ids.size} kinds of case`);
  assert.ok(fills.some((f) => f === 1) && fills.some((f) => f < 0.6), 'full ones and ones with room');
});

test('people do not all have the same few sculpts', () => {
  for (const seed of [3, 99, 2024]) for (const week of [1, 4, 8]) {
    const caps = stops(meetup(seed, week)).filter((s) => s.own && s.id !== 'you').flatMap((s) => broughtBy(s.own)), count = new Map();
    for (const c of caps) count.set(c.sculpt, (count.get(c.sculpt) ?? 0) + 1);
    assert.equal(new Set(caps.map((c) => c.uid)).size, caps.length, 'two caps with one number');
    assert.ok(count.size > caps.length / 2, `${count.size} sculpts on ${caps.length} caps`);
    assert.ok(Math.max(...count.values()) <= Math.max(3, caps.length / 8), `${Math.max(...count.values())} of one sculpt on ${caps.length} caps`);
  }
});
