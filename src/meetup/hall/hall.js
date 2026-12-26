// The meetup, while you walk round it: people looking, talking and taking pictures, and
// you among them. The venues and the people are baked by tools/hall.mjs and laid out in
// venues.js. This file is decoration too. What is on the tables is in meetup.js, and
// hallscreen.js puts a button over everything you can click.

import { colours, drawLive, fairyLights, findLive, lightAt, mix, paintPlanes, paintSky } from '../../room/room-paint.js';
import { alive } from './hall-life.js';
import { PERSON, facing, lapAt, planOf } from './hall-map.js';
import { GROUND, hallColours, hallLight } from './hall-colours.js';
import { layBoards } from './hall-boards.js';
import { pixelsOf } from '../../ui/legend.js';
import { stamp } from '../../room/room-fx.js';
import { fetched } from '../crowd.js';
import { dice, hash } from '../../season/chance.js';
import { calm } from '../../ui/motion.js';
import { aged, cast } from '../../room/looks.js';
import { wearing } from '../../room/wardrobe.js';
import { readingTime } from '../talk/talk.js';

const { min, max, floor, round, hypot, sin, abs, random } = Math;
const FRAME = 1000 / 16, STRIDE = 0.15;                              // how far each of the four walking pictures goes
const any = (list) => list[floor(random() * list.length)];

// --- the pictures ---------------------------------------------------------------------------

const venues = {};
let folk = null;
const span = ({ from, span: wide }, b) => from + (b / 255) * wide;
/** Which pixels of somebody there are, and how near each is. */
const measured = (s) => {
  if (s.deep) return s;
  s.on = [];
  s.mat.forEach((m, k) => { if (m) s.on.push(k); });
  s.deep = Float32Array.from(s.near, (b) => span(PERSON, b));
  return s;
};
/** Fetch a venue and the people ahead of time. */
export function readyHall(id) {
  folk ??= fetched('folk.bin');
  venues[id] ??= fetched(`venues/${id}.bin`).then((H) => {
    const plan = planOf(id), floors = GROUND.map((m) => H.mats.indexOf(m));
    H.deep = Float32Array.from(H.room.near, (b, k) => (H.room.mat[k] ? span(plan.deep, b) : -99));
    H.ground = Uint8Array.from(H.room.mat, (m) => floors.includes(m));
    H.live = findLive(H.room, H.mats);
    return H;
  });
  const both = Promise.all([venues[id], folk]);
  both.catch(() => { folk = null; delete venues[id]; });             // try again next time
  return both;
}

/** Somebody in one pose, coloured the first time it is needed. */
function dressed(F, kit, p, pose) {
  const seen = p.dir === 'N' ? F.behind[pose] ?? pose : pose, name = `${p.dir}-${seen}`;
  if (!p.art[name]) {
    const s = measured(wearing(F, name, p.look.wear)), out = new Uint8ClampedArray(s.w * s.h * 4);
    paintPlanes(s, F.mats, colours(kit, p.look), lightAt(0.36), out);
    drawLive(s, (s.live ??= findLive(s, F.mats)), { fairy: () => [255, 255, 255] }, 0, out);
    p.art[name] = { s, from: new Uint32Array(out.buffer) };
  }
  return p.art[name];
}

// --- what people do -----------------------------------------------------------------------------

const ACTS = {
  board: ['look', 'lean', 'lean', 'point', 'photo', 'crouch', 'talk', 'wow', 'look'], maker: ['look', 'lean', 'point', 'talk', 'wow', 'photo', 'look'], switches: ['press', 'press', 'laugh', 'press', 'look'], raffle: ['look', 'talk', 'point', 'laugh', 'lean', 'wow'], pour: ['lean', 'press', 'crouch', 'look', 'press', 'wow', 'lean'],
  star: ['photo', 'crouch', 'photo', 'lean', 'point', 'wow', 'look'], pose: ['wave', 'laugh', 'cheer', 'idle'], coffee: ['drink', 'idle', 'drink', 'look'], shelf: ['look', 'point', 'lean', 'idle'], play: ['press', 'press', 'laugh', 'press', 'cheer'],
  chat: ['idle', 'look'], round: ['cheer', 'photo', 'wow', 'talk', 'lean', 'laugh', 'cheer', 'crouch'], waiting: ['look', 'talk', 'lean', 'idle'], host: ['idle', 'idle', 'look', 'laugh'], staff: ['press', 'look', 'press', 'idle'],
};
const SEATED = { talk: 'sitTalk', laugh: 'sitLaugh', wave: 'sitTalk', cheer: 'sitLaugh', wow: 'sitLaugh' };
/** The picture for what somebody is doing, `t` seconds in. */
const POSES = {
  talk: (t) => ['talkA', 'idle', 'talkB', 'idle', 'talkA', 'talkB'][floor(t * 2.6) % 6], laugh: (t) => (t * 5 % 2 < 1.3 ? 'laugh' : 'talkB'), cheer: (t) => (t * 5 % 2 < 1 ? 'cheerA' : 'cheerB'), press: (t) => (t * 4.4 % 2 < 1 ? 'press' : 'look'),
  drink: (t) => (t < 1.5 ? 'drink' : 'idle'), look: (t) => (t % 3 < 2.4 ? 'look' : 'idle'), wave: (t) => (t * 6 % 2 < 1 ? 'cheerA' : 'talkA'), point: (t) => (t < 0.9 ? 'point' : 'talkB'), sad: (t) => (t < 2 ? 'sad' : 'idle'),
  skate: (t) => (t % 1.5 < 0.75 ? 'walk0' : 'walk2'),
};
const MARKS = { talk: ['cap', 'cap', 'heart', 'star', '?'], laugh: ['note', 'heart'], wow: ['!', '!', 'heart'], press: ['note'], cheer: ['heart', 'star'], sad: ['drop'], point: ['cap', '!'], photo: ['heart'] };
const CLICK = { photo: 0.7, crouch: 0.9 };                            // when the flash goes off

function begin(p, act, seconds, mark) {
  Object.assign(p, { act, since: 0, until: seconds, mark: mark ? { name: mark, age: 0 } : null });
}
/** Set off for a place. `then` is called on getting there. */
function send(st, p, at, speed, then) {
  p.path = st.plan.route([p.x, p.y], at);
  p.speed = speed;
  p.then = () => { p.dir = at[2] ?? p.dir; then?.(); };
  p.mark = null;
}
/** Be there already. */
function put(p, at) {
  [p.x, p.y] = at;
  p.dir = at[2] ?? p.dir;
  p.path = [];
}
function settle(p, place) {
  if (p.place) p.place.by = null;
  p.place = place;
  place.by = p;
}
const here = (p) => p && !p.path.length;

/** Somewhere else to go. Someone standing alone soon gets company, and so does someone who wants a picture taken. */
function wander(st, p) {
  const { places } = st, at = p.place, with_ = (q, kinds) => places.some((o) => o !== q && kinds.includes(o.kind) && here(o.by));
  const odds = (q) => (q.kind === 'chat' ? (places.some((o) => o.group === q.group && here(o.by)) ? 5 : 0.4) : q.kind === 'star' ? (with_(q, ['pose']) ? 6 : 1.6) : q.kind === 'pose' ? (with_(q, ['star']) ? 3 : 0.4) : q.table && q.table === at?.table ? 3 : q.kind === 'play' ? 1.6 : 1);
  const free = places.filter((q) => !q.by && (q.table ? q !== at : q.kind !== at?.kind)), yours = st.result === 'passed' ? st.yours.filter((q) => !q.by).slice(0, 5) : [];
  let ticket = random() * (free.reduce((a, q) => a + odds(q), 0) + yours.length * 3);
  const next = yours.find(() => (ticket -= 3) < 0) ?? free.find((q) => (ticket -= odds(q)) < 0) ?? free[0];
  if (!next) { p.stay = 2; return; }
  settle(p, next);
  p.stay = 2 + floor(random() * 4);
  send(st, p, next.at, 0.85 + random() * 0.4, () => begin(p, 'idle', 0.3));
}

/** People who are talking take turns: one says something and the others listen. */
function converse(st, p, mates) {
  if (mates.some((m) => m.telling)) { begin(p, random() < 0.25 ? 'laugh' : 'idle', 0.6 + random() * 0.8); return; }
  const turn = (st.turns[p.place.group] ??= { who: null, until: 0 });
  if (!mates.includes(turn.who) || st.now > turn.until) { const next = any(mates.filter((m) => m !== turn.who)); Object.assign(turn, { who: next, until: st.now + 1.6 + random() * 1.8 }); if (next !== p) next.until = 0; }
  if (turn.who === p) begin(p, 'talk', max(0.4, turn.until - st.now), random() < 0.5 ? any(MARKS.talk) : null);
  else begin(p, random() < 0.2 ? 'laugh' : 'idle', 0.5 + random() * 0.8, null);
}

/** Whether something at a point of the picture is well inside the window. */
const inSight = ({ cam, win: { w, h } }, [x, y]) => x > cam.x + 20 && x < cam.x + w - 20 && y > cam.y + 24 && y < cam.y + h - 40;
/** The table that somebody is standing at, as the id of what lies there. */
const stopBy = (st, p) => (p.place?.table === undefined ? undefined : st.plan.stops.filter((s) => s.table === p.place.table).sort((a, b) => hypot(a.at[0] - p.x, a.at[1] - p.y) - hypot(b.at[0] - p.x, b.at[1] - p.y))[0]?.id);
/** Whose voice it is: a name, or the id of the table they are at. */
const voiceBy = (p) => p.face?.name ?? p.id ?? p.role;
/** Whoever stands or sits where you can see them, and might say something to somebody. */
const inView = (st) => st.people.filter((p) => !p.held && (p.role === 'guest' || (p.role === 'seat' && p.place.group !== undefined)) && here(p) && p.top && inSight(st, p.top));
/** Every two people close enough to be heard who stand or sit next to each other, in any order. Those who came to talk go first. */
function pairsNear(st) {
  const heard = inView(st);
  const pairs = heard.flatMap((a, i) => heard.slice(i + 1).filter((b) => a.role === b.role && hypot(a.x - b.x, a.y - b.y) < 1.5).map((b) => [a, b])), together = pairs.filter(([a, b]) => a.place.group !== undefined && a.place.group === b.place.group);
  const shuffled = (list) => list.map((pair) => [random(), pair]).sort((a, b) => a[0] - b[0]).map(([, pair]) => pair);
  return [...shuffled(together), ...shuffled(pairs.filter((pair) => !together.includes(pair)))];
}
/** Nobody near you has company, so somebody walks over to one of them, or into view if there is nobody. */
function company(st) {
  const by = (p) => (q) => hypot(q.x - p.x, q.y - p.y), free = st.places.filter((q) => !q.by && !['star', 'pose'].includes(q.kind)), near = inView(st).filter((p) => p.role === 'guest');
  const beside = near.flatMap((p) => free.filter((q) => hypot(q.at[0] - p.x, q.at[1] - p.y) < 1.4).map((q) => [q, p]));
  const [place, whom] = beside.length ? any(beside) : [any(free.filter((q) => { const [x, y] = st.plan.project(q.at[0], q.at[1]); return inSight(st, [x, y - 66]); }))];
  if (!place) return;
  const from = by({ x: place.at[0], y: place.at[1] }), [friend] = st.people.filter((p) => p.role === 'guest' && here(p) && p !== whom && (whom || !near.includes(p))).sort((a, b) => from(a) - from(b));
  if (!friend) return;
  settle(friend, place);
  friend.stay = 4;
  if (whom) whom.stay = 4;
  send(st, friend, place.at, 1.2, () => begin(friend, 'wave', 0.9));
}
/**
 * What those two say, a line at a time. One pair can be heard at once, and then it is quiet for a bit. `onSay` puts
 * the words over whoever says them, and gives back false if there is no room there or nobody is listening. With `ask` it only
 * says whether it could, so that nobody asks something and is left without an answer.
 * In between, somebody says something on their own: about what they are looking at, to you as you stand there, or because they came over to you.
 */
function gossip(st, dt, onSay) {
  const g = st.gossip, hush = (wait) => { for (const p of g.who ?? []) p.telling = false; Object.assign(g, { who: null, solo: false, wait }); onSay(null); };
  if (st.called) { if (g.who) hush(0); return; }
  if (g.who && !g.who.every(here)) { hush(2); return; }
  if (st.call && (g.who || g.wait > 0)) hush(0);                      // whoever came over to you goes first
  if ((g.wait -= dt) > 0 || !st.talks.length) return;
  if (g.solo) { hush(1.5 + random() * 3); return; }
  const alone = (p, text, call = false) => {
    if (!text || onSay({ at: p.top, text, who: voiceBy(p), ...(call && { call: p.face.name }) }) === false) return false;
    const seconds = readingTime(text) * (call ? 2.2 : 1);
    Object.assign(g, { who: [p], solo: true, wait: seconds });
    p.telling = true;
    begin(p, 'talk', seconds);
    return true;
  };
  if (!g.who && st.call) { const { p, text } = st.call; st.call = null; if (alone(p, text, true)) return; }
  if (!g.who && st.remark && random() < 0.5) {
    const by = (p) => hypot(p.x - st.you.x, p.y - st.you.y), all = inView(st), p = (random() < 0.4 && here(st.you) && all.filter((o) => by(o) < 2.6).sort((a, b) => by(a) - by(b))[0]) || (all.length && any(all)), near = p && by(p) < 2.6 && here(st.you);
    if (p && alone(p, st.remark({ stop: stopBy(st, p), near, name: p.face?.name }))) { if (near && p.role === 'guest') { p.dir = facing(st.you.x - p.x, st.you.y - p.y); p.stare = true; } return; }
  }
  if (!g.who) {
    const talk = st.talks[g.next % st.talks.length], who = pairsNear(st).find((pair) => talk.every((text, i) => onSay({ at: pair[i % 2].top, text, ask: true }) !== false));
    if (!who) { g.wait = 1; if (++g.alone % 3 === 0 && !st.quiet) company(st); return; }
    Object.assign(g, { who, line: 0, alone: 0 });
    for (const p of who) p.telling = true;
  }
  const text = st.talks[g.next % st.talks.length][g.line];
  if (text === undefined) { g.next++; hush(4 + random() * 5); return; }
  const [p, q] = g.line % 2 ? [g.who[1], g.who[0]] : g.who, seconds = readingTime(text);
  if (onSay({ at: p.top, text, who: voiceBy(p) }) === false) { hush(1.5); return; }
  begin(p, 'talk', seconds);
  begin(q, 'idle', seconds);
  if (p.role === 'guest') for (const [a, b] of [[p, q], [q, p]]) { a.dir = facing(b.x - a.x, b.y - a.y); a.stare = true; }
  g.line++;
  g.wait = seconds;
}

/** A place to stand and talk to somebody: near them, and the nearest to where `q` is now. */
function beside(st, p, q) {
  const all = Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return st.plan.nearestOpen(p.x + Math.cos(a) * 0.7, p.y + sin(a) * 0.7); }), fair = all.filter(([x, y]) => { const far = hypot(x - p.x, y - p.y); return far > 0.4 && far < 1.4; });
  return (fair.length ? fair : all).sort((a, b) => hypot(a[0] - q.x, a[1] - q.y) - hypot(b[0] - q.x, b[1] - q.y))[0];
}
/** Somebody stands still for you, or gets on with their evening again. */
function hold(p) { if (p.path.length) { p.path = []; p.then = null; } p.held = true; p.mark = null; begin(p, 'idle', 0.4); }
function letGo(p) { p.held = false; p.stay = 0; if (p.role !== 'guest' && p.place?.at) p.dir = p.place.at[2] ?? p.dir; }
/** Now and then somebody who has something to say comes over to you while you stand there. */
function approach(st, dt) {
  const c = st.caller, { you } = st;
  if (c.p) { if ((c.left -= dt) < 0 || st.called) { if (c.p.held && !c.met) letGo(c.p); Object.assign(c, { p: null, met: false }); } return; }
  if (st.called || st.busy || !st.callOut || !here(you) || c.times >= 4 || (c.wait -= dt) > 0) return;
  c.wait = 4;
  const by = (p) => hypot(p.x - you.x, p.y - you.y), p = st.people.filter((o) => o.role === 'guest' && o.face && here(o) && !o.telling && !o.held && by(o) < 7).sort((a, b) => by(a) - by(b)).find((o) => st.callOut(o.face, true));
  if (!p) return;
  Object.assign(c, { p, left: 24, met: false, times: c.times + 1, wait: 40 + random() * 30 });
  send(st, p, beside(st, you, p), 1.3, () => { if (!here(you) || st.busy) { c.left = 0; return; } hold(p); c.left = 11; p.dir = facing(you.x - p.x, you.y - p.y); begin(p, 'wave', 0.9, '!'); st.call = { p, text: st.callOut(p.face) }; });
}

/** Choose what to do next. */
function think(st, p) {
  if (p.held) { begin(p, random() < 0.2 ? 'talk' : 'idle', 0.7 + random()); return; }
  if (p.telling) { begin(p, p.act, 0.5); return; }
  if (p.next) { const { act, seconds, mark } = p.next; p.next = null; begin(p, act, seconds, mark); return; }
  if (p.role === 'you') { begin(p, st.result && p.home ? any(st.result === 'passed' ? ['cheer', 'laugh', 'talk'] : ['talk', 'laugh', 'look', 'idle']) : any(p.at ? ['look', 'lean', 'idle', 'point'] : ['idle', 'idle', 'look']), 1.4 + random() * 2); return; }
  if (p.role === 'guest' && !st.called && p.stay-- <= 0) { wander(st, p); return; }
  if (p.stare) { p.stare = false; p.dir = p.place.at[2]; }                                             // back to what they were doing
  const { kind, group, table } = p.place;
  if (group !== undefined) { const mates = st.people.filter((o) => o.place?.group === group && here(o)); if (mates.length > 1) { converse(st, p, mates); return; } }
  const act = any(ACTS[p.role === 'guest' ? (st.called ? 'waiting' : kind) : p.role] ?? ACTS.chat);
  begin(p, act, CLICK[act] ? 1.6 : 1.2 + random() * 1.8, MARKS[act] && random() < 0.4 ? any(MARKS[act]) : null);
  // Whoever brought it has something to say about it.
  if (p.role !== 'guest' || !table || !['talk', 'point'].includes(act)) return;
  const host = st.people.filter((o) => o.role === 'host' && o.place.table === table).sort((a, b) => hypot(a.x - p.x, a.y - p.y) - hypot(b.x - p.x, b.y - p.y))[0];
  if (host && !host.next) { host.until = min(host.until, host.since + 0.8); host.next = { act: random() < 0.75 ? 'talk' : 'laugh', seconds: 1.4 + random(), mark: random() < 0.4 ? any(MARKS.talk) : null }; }
}

/** You come in at the door, unless you have gone somewhere already. */
function comeIn(st) {
  const { you, plan } = st, [x, y] = plan.entry;
  st.enter = 0;
  if (here(you) && you.x === x && you.y === y) send(st, you, plan.inside, 1.3, () => begin(you, 'wave', 0.9));
}

function live(st, dt) {
  st.now += dt;
  if (st.enter && (st.enter = max(0, st.enter - dt)) === 0) comeIn(st);
  for (const p of st.people) {
    p.since += dt;
    if (p.mark && (p.mark.age += dt) > 1.7) p.mark = null;
    if (p.role === 'skater') { p.lap += (p.speed * dt) / 13; [p.x, p.y, p.dir] = lapAt(st.plan.venue.laps, p.lap, p.lane); continue; }
    if (!p.path.length) { if (p.since > p.until) think(st, p); continue; }
    for (let left = p.speed * dt; left > 0 && p.path.length;) {
      const [x, y] = p.path[0], dx = x - p.x, dy = y - p.y, far = hypot(dx, dy);
      if (far > 0.01) p.dir = facing(dx, dy);
      const go = min(left, far);
      if (far) { p.x += (dx / far) * go; p.y += (dy / far) * go; }
      p.gone += go;
      left -= go;
      if (go === far) p.path.shift();
    }
    if (!p.path.length) { const { then } = p; p.then = null; begin(p, 'idle', 0.3); then?.(); }
  }
}

// --- drawing ----------------------------------------------------------------------------------------

const WHITE = 0xffffffff;
/** Draw the part of the venue that the window shows. */
function paint(st, t) {
  const { H, F, kit, plan, win, cam, sky, fairy, quiet } = st, { w, h, all, deep } = win, { x: cx, y: cy } = cam, W = H.w;
  drawLive(H.room, H.live, { sky, fairy }, quiet ? 0 : t, st.first);
  for (let j = 0; j < h; j++) { const k = (cy + j) * W + cx; all.set(st.base.subarray(k, k + w), j * w); deep.set(H.deep.subarray(k, k + w), j * w); }
  alive({ plan, kit, w, h, x: cx, y: cy, all, deep, t: quiet ? 0 : t });
  // A white line round the keyboard under the pointer.
  for (const k of st.rims[st.over] ?? []) { const x = (k % W) - cx, y = floor(k / W) - cy; if (x >= 0 && y >= 0 && x < w && y < h) all[y * w + x] = WHITE; }
  // Shadows first, so that they only fall on the floor.
  for (const p of st.people) {
    const [fx, fy] = plan.project(p.x, p.y).map(round), sx = fx - cx, sy = fy - cy;
    if (p.role === 'seat' || p.x < -plan.hall.x + 0.1 || sx < -11 || sy < -5 || sx > w + 11 || sy > h + 5) continue;
    for (let j = -5; j <= 5; j++) for (let i = -11; i <= 11; i++) {
      const x = sx + i, y = sy + j, k = y * w + x;
      if (x < 0 || y < 0 || x >= w || y >= h || !H.ground[(y + cy) * W + x + cx] || (i / 11) ** 2 + (j / 5) ** 2 > 1) continue;
      const c = all[k];
      all[k] = (0xff000000 | (((c >> 16) & 255) * 0.72) << 16 | (((c >> 8) & 255) * 0.62) << 8 | ((c & 255) * 0.62)) >>> 0;
    }
  }
  // A person hides whatever is further away, and is hidden by whatever is nearer.
  for (const p of st.people) {
    const walking = p.path.length > 0 && !quiet, [fx, fy] = plan.project(p.x, p.y).map(round);
    p.top = [fx, fy - 66];
    if (fx - cx < -40 || fx - cx > w + 40 || fy - cy < -20 || fy - cy > h + 90) continue;
    const doing = p.role === 'seat' ? SEATED[p.act] ?? 'sit' : POSES[p.act]?.(quiet ? 0 : p.since) ?? p.act, pose = walking ? `walk${floor(p.gone / STRIDE) % 4}` : doing === 'sitTalk' && p.since * 2.4 % 2 > 1.3 ? 'sit' : doing;
    const { s, from } = dressed(F, kit, p, pose), near = plan.nearness(p.x, p.y) + 0.06, x0 = fx + s.x - cx, y0 = fy + s.y - cy, outside = p.x < -plan.hall.x + 0.35;
    p.top = [fx, y0 + cy];
    for (const k of s.on) {
      const x = x0 + (k % s.w), y = y0 + floor(k / s.w), q = y * w + x;
      if (x < 0 || y < 0 || x >= w || y >= h || (outside && deep[q] === -99)) continue;
      const d = near + s.deep[k];
      if (d > deep[q]) { deep[q] = d; all[q] = from[k]; }
    }
  }
  win.ctx.putImageData(win.image, 0, 0);
}

/** A little speech bubble with a picture in it. */
function bubble(ctx, kit, [x, y], name, age) {
  const rise = max(0, 3 - floor(age * 24)), x0 = x + 3, y0 = y - 13 + rise;
  for (const [c, a, b, cw, ch] of [['#2b2034', 1, -1, 13, 13], ['#2b2034', 0, 0, 15, 11], ['#fffaf3', 1, 0, 13, 11], ['#2b2034', 2, 11, 4, 2], ['#fffaf3', 3, 10, 2, 2]]) { ctx.fillStyle = c; ctx.fillRect(x0 + a, y0 + b, cw, ch); }
  if (name === 'cap') for (const [c, a, b, cw, ch] of [[mix(kit.accent, '#000000', 0.35), 3, 2, 9, 7], [kit.accent, 4, 2, 7, 5], [mix(kit.accent, '#ffffff', 0.4), 4, 2, 7, 1]]) { ctx.fillStyle = c; ctx.fillRect(x0 + a, y0 + b, cw, ch); }
  else if (name.length === 1) { ctx.fillStyle = '#2b2034'; const { dots, width } = pixelsOf(name); for (const [i, j] of dots) ctx.fillRect(x0 + round(7.5 - width / 2) + i, y0 + 1 + j, 1, 1); }
  else stamp(ctx, name, x0 + 7.5, y0 + 5.5, { heart: '#e8437b', star: '#f0a21c', note: '#4b4f9c', drop: '#3f9fe0' }[name], null);
}

function extras(st, t) {
  const { win: { ctx }, kit, quiet, cam, plan } = st;
  ctx.setTransform(1, 0, 0, 1, -cam.x, -cam.y);
  // An arrow over everybody you have not been to yet, and over your own table.
  if (!st.called) for (const s of plan.stops) {
    const on = st.over === s.id || st.going === s.id;
    if (st.seen.has(s.id) && !on) continue;
    const [px, py] = (s.host ? plan.project(s.host[0], s.host[1], 1.56) : plan.project(s.at[0], s.at[1] + 0.1, s.at[2] + 0.46)).map(round), y = py - 4 + (quiet ? 0 : round(sin(t * 3 + s.at[0] * 2) * 1.4)) - (on ? 2 : 0);
    ctx.fillStyle = '#2b2034'; for (const [a, b, c, d] of [[-5, -1, 11, 4], [-4, 3, 9, 1], [-3, 4, 7, 1], [-2, 5, 5, 1], [-1, 6, 3, 1]]) ctx.fillRect(px + a, y + b, c, d);
    ctx.fillStyle = on ? '#ffffff' : st.arrow; for (const [a, b, c, d] of [[-4, 0, 9, 2], [-3, 2, 7, 1], [-2, 3, 5, 1], [-1, 4, 3, 1], [0, 5, 1, 1]]) ctx.fillRect(px + a, y + b, c, d);
  }
  for (const p of st.people) {
    if (p.mark && !p.path.length) bubble(ctx, kit, p.top, p.mark.name, quiet ? 1 : p.mark.age);
    // The flash goes off.
    const click = CLICK[p.act];
    if (click && !p.path.length && !quiet && p.since > click && p.since < click + 0.16) { const [x, y] = [p.top[0] + { N: 5, S: -5, E: 12, W: -12 }[p.dir], p.top[1] + 18]; ctx.fillStyle = '#ffffff'; for (const [a, b] of [[9, 1], [1, 9], [5, 3], [3, 5]]) ctx.fillRect(x - floor(a / 2), y - floor(b / 2), a, b); }
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
}

// --- the hall, while it is open ------------------------------------------------------------------------

let st = null;                                                       // the evening so far, kept when the page is drawn again

/** The pixels round the edge of a set of them. */
function rimOf(on, w) {
  const own = new Set(on), rim = new Set();
  for (const k of on) for (const by of [1, -1, w, -w, w + 1, w - 1, -w + 1, -w - 1]) if (!own.has(k + by)) rim.add(k + by);
  return [...rim];
}

/** The place with everybody's keyboard on its tables. `laid` says which one is yours, so that it is painted again when you change it. */
function furnish([H], { venue, kit, boards, laid }) {
  const plan = planOf(venue), first = new Uint8ClampedArray(H.w * H.h * 4), light = hallLight(venue, plan.venue.time);
  paintPlanes(H.room, H.mats, hallColours(kit, venue), light, first);
  const spots = layBoards(H.room, H.mats, boards, light, first);
  return { laid, first, base: new Uint32Array(first.buffer), rims: Object.fromEntries(plan.boards.map((b, i) => [b.id, rimOf(spots[i], H.w)])) };
}

function arrive(key, [H, F], { venue, kit, seed, look, boards, laid, result, talks = [], faces = [], workers = [], hosts = {}, wait = 0 }) {
  const plan = planOf(venue), { time } = plan.venue, sky = new ImageData(40, 44), d = dice(hash(`${seed}/hall`));
  paintSky(sky, time);
  const places = plan.places.map((p) => ({ ...p, by: null })), yours = plan.crowd.map((at) => ({ at, kind: 'round', by: null }));
  const blank = { x: 0, y: 0, dir: 'S', gone: 0, act: 'idle', since: 0, mark: null }, stops = plan.stops.filter((s) => s.host), seats = plan.seats.filter((s) => s.plays || d.odds(0.85));
  const guests = plan.venue.guests, laps = plan.venue.laps?.[4] ?? 0, names = cast(kit, seed, stops.length + guests + seats.length + plan.staff.length + laps);
  const you = { ...blank, path: [], art: {}, until: 0, role: 'you', look }, people = [you];
  const join = (one, role, at, more) => { const p = { ...blank, ...one, path: [], art: {}, role, until: d.in(0, 2), ...more }; put(p, at); people.push(p); return p; };
  stops.forEach((s, i) => join(hosts[s.id] ? { ...names[i], look: hosts[s.id] } : names[i], 'host', s.host, { id: s.id, place: { table: s.table, at: s.host, kind: 'host' } }));
  const others = names.slice(stops.length);
  st = {
    key, H, F, kit, plan, ...furnish([H], { venue, kit, boards, laid }), sky, fairy: fairyLights(kit, 0.8), people, you, places, yours, result, called: false, over: null, going: null, seen: new Set(), cam: null, view: null, turns: {}, now: 0, talks, gossip: { who: null, solo: false, wait: 2.5, next: 0, line: 0, alone: 0 }, caller: { p: null, left: 0, wait: 16, times: 0, met: false }, call: null, busy: false,
    arrow: kit.accent,
  };
  // Everybody you can talk to has a name. Those with a look of their own have been here before.
  let named = 0;
  const known = (p) => { const face = faces[named++]; if (face) Object.assign(p, { face, look: face.look ?? aged(p.look, face.age) }); return p; };
  seats.forEach((s) => join(others.pop(), 'seat', s.at, { place: { at: s.at, kind: 'seat', group: s.plays ? undefined : `seat${s.kind === 'chair' ? '' : s.group}` } }));
  plan.staff.forEach((at, i) => join(others.pop(), 'staff', at, { place: { at, kind: 'staff' }, face: workers[i] }));
  for (let i = 0; i < laps; i++) { const lap = (i + d.in(0, 0.5)) / laps, lane = d.in(-0.25, 0.3); join(others.pop(), 'skater', lapAt(plan.venue.laps, lap, lane), { lap, lane, act: 'skate', speed: d.in(0.9, 1.5), place: { kind: 'ice' } }); }
  // Everyone else is here already: some talking, somebody having a picture taken, and the rest at the tables.
  const shuffled = places.map((p) => [d.next(), p]).sort((a, b) => a[0] - b[0]).map(([, p]) => p), groups = [...new Set(shuffled.filter((p) => p.kind === 'chat').map((p) => p.group))].slice(0, Math.ceil(guests / 6));
  const line = [...(result === 'passed' ? yours.slice(0, 6) : []), ...groups.flatMap((g) => places.filter((p) => p.group === g)), ...places.filter((p) => p.kind === 'pose').slice(0, 1), ...shuffled.filter((p) => p.kind === 'star').slice(0, 2), ...shuffled.filter((p) => !['chat', 'pose', 'star'].includes(p.kind)), ...shuffled];
  for (const place of line) { if (people.filter((p) => p.role === 'guest').length >= guests) break; if (!place.by) settle(join(others.pop(), 'guest', place.at, { stay: d.int(1, 5) }), place); }
  for (const p of people) if (p.role === 'guest') known(p);
  for (const p of people) if (p.role === 'seat' && p.place.group !== undefined) known(p);
  if (result) { put(you, plan.stopAt('you').you); you.home = true; begin(you, result === 'passed' ? 'cheer' : 'wave', 3, result === 'passed' ? 'star' : 'heart'); } else if (calm()) put(you, plan.inside);
  else { put(you, plan.entry); st.enter = wait; if (!wait) comeIn(st); }
}

/**
 * Show the meetup on a canvas, `w` by `h` art pixels of it.
 *
 * key     names the evening. With the same key, everyone carries on from where they were
 * venue   which of VENUES it is           boards   what is on the plan's `boards`, as hall-boards.js paints them
 * look    how the player looks            result   'passed' or 'failed', once your board has been seen
 * seen    the ids of what you have looked at already       laid   names your own keyboard as it is now
 * onStop(id)   called when you get to something       onGo(id)   when you set off for it
 * onOver(id)   what the pointer is on, or null        onView(x, y, you)   where the window is, whenever it moves
 * talks   what can be overheard, as talk.js has it    onSay({ at, text, who })   somebody says this, with the top of their head `at`, or null. Its `call` is their name if it is for you
 * faces   who the visitors are, those with a `look` first, and `workers` who works there: { name, look }; `hosts` is the look of whoever is always the same, by the id of their table    remark({ stop, near, name })   what somebody says on their own there, or null
 * wait    how long you stay in the door before you come in, in seconds
 * callOut(face, ask)   what they say when they come over to you. With `ask` it only says whether they would
 * onTalk(face, person)   you are standing in front of somebody    onNear({ at, face }, or null)   whom the pointer is on, each time they move
 */
export async function openHall(canvas, { key, w, h, by, seen, onStop, onGo, onOver, onView, onSay = () => false, onTalk, onNear, ...how }) {
  const got = await readyHall(how.venue);
  if (st?.key !== key) arrive(key, got, how); else if (st.laid !== how.laid) Object.assign(st, furnish(got, how));
  const mine = st, view = canvas.getContext('2d'), { you, plan } = mine;
  mine.seen = seen;
  Object.assign(mine, { remark: how.remark, callOut: how.callOut, busy: false });
  let pointed = null, talked = null;                                // whom the pointer is on, and whom you are talking to
  for (const p of mine.people) if (p.held) letGo(p);
  mine.over = null;
  if (mine.win?.w !== w || mine.win.h !== h) {
    const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true }), image = new ImageData(w, h);
    Object.assign(ctx.canvas, { width: w, height: h });
    Object.assign(mine, { win: { w, h, ctx, image, all: new Uint32Array(image.data.buffer), deep: new Float32Array(w * h) }, cam: null });
  }
  let before = performance.now(), beat = null, told = '';
  const aim = (quiet) => {
    const edge = [plan.view.w - w, plan.view.h - h], want = mine.view ? mine.view.map((v, i) => max(0, min(edge[i], v))) : plan.frameOn([you.x, you.y], w, h), at = mine.eye;
    mine.eye = mine.cam && !quiet && !mine.held ? [0, 1].map((i) => at[i] + (want[i] - at[i]) * 0.2) : want;
    mine.cam = { x: round(mine.eye[0]), y: round(mine.eye[1]) };
    const news = `${mine.cam.x}/${mine.cam.y}/${round(you.x * 5)}/${round(you.y * 5)}`;
    if (news !== told) { told = news; onView(mine.cam.x, mine.cam.y, [you.x, you.y]); }
  };
  const step = () => {
    if (!canvas.isConnected || st !== mine) return;
    const now = performance.now(), dt = min(0.12, (now - before) / 1000), quiet = calm();
    before = now;
    mine.quiet = quiet;
    if (!quiet) { live(mine, dt); approach(mine, dt); }
    aim(quiet);
    paint(mine, now / 1000);
    extras(mine, now / 1000);
    gossip(mine, dt, onSay);
    if (pointed) onNear?.({ at: pointed.top, face: pointed.face });
    view.imageSmoothingEnabled = false;
    view.clearRect(0, 0, canvas.width, canvas.height);
    view.drawImage(mine.win.ctx.canvas, 0, 0, w, h, 0, 0, w * by, h * by);
    beat = setTimeout(() => requestAnimationFrame(step), quiet ? 300 : max(0, FRAME - (performance.now() - now)));
  };

  const greet = (id) => {
    mine.going = null;
    you.at = id;
    you.home = id === 'you';
    const host = mine.people.find((p) => p.id === id);
    if (host) begin(host, random() < 0.5 ? 'wave' : 'talk', 1.6, any(['cap', 'heart', '!']));
    begin(you, id === 'you' ? 'idle' : 'lean', 2);
    onStop(id);
  };
  const lengthOf = (p) => p.path.reduce(([sum, x, y], [a, b]) => [sum + hypot(a - x, b - y), a, b], [0, p.x, p.y])[0];
  /** Nobody has to wait for you any longer. */
  const free = () => { for (const p of mine.people) if (p.held) letGo(p); };
  const hall = {
    /** Walk over to something, in no more than so many seconds. Asked twice, you are there at once. */
    goTo(id, seconds = 1.3) {
      free();
      const { you: at } = plan.stopAt(id), there = mine.going === id || calm() || (you.at === id && here(you));
      you.at = null;
      mine.view = null;
      if (there) { you.then = null; put(you, at); greet(id); return; }
      mine.going = id;
      onGo(id);
      const least = seconds > 2 ? 1.2 : 2.5;                             // a stroll, or getting on with it
      send(mine, you, at, least, () => greet(id));
      you.speed = max(least, lengthOf(you) / seconds);                 // nobody wants to watch a long walk
    },
    walkTo(x, y) {
      free();
      mine.going = mine.view = null;
      you.at = you.home = null;
      const at = plan.nearestOpen(x, y);
      if (calm()) put(you, at); else { send(mine, you, at, 2.4); you.speed = max(2.4, lengthOf(you) / 2.2); }
      onGo(null);
    },
    /** Go and talk to somebody. They wait for you, and look up. Asked twice, you are there at once. */
    meet(p) {
      const again = mine.going === p, there = () => {
        mine.going = null;
        if (p.role === 'guest') p.dir = facing(you.x - p.x, you.y - p.y);
        you.dir = facing(p.x - you.x, p.y - you.y);
        begin(p, 'wave', 0.9);
        begin(you, 'talk', 1.2);
        talked = p;
        onTalk?.(p.face, p);
      };
      if (talked && talked !== p) letGo(talked);
      if (mine.caller.p === p) mine.caller.met = true;
      for (const o of mine.people) if (o.held && o !== p) letGo(o);
      hold(p);
      you.at = you.home = null;
      mine.view = null;
      onGo(null);
      const at = beside(mine, p, you), near = hypot(you.x - p.x, you.y - p.y) < 1.3 && here(you);
      mine.going = p;
      if (near || again || calm()) { you.then = null; if (!near) put(you, at); there(); return; }
      send(mine, you, at, 2.5, there);
      you.speed = max(2.5, lengthOf(you) / 1.3);
    },
    /** Somebody by name, or whoever is nearest and has something left to say. `left(face)` knows that. */
    someone: (name) => mine.people.find((p) => p.face?.name === name),
    nearest(left) { const by = (p) => hypot(p.x - you.x, p.y - you.y) - (mine.caller.p === p ? 99 : 0); return mine.people.filter((p) => p.face && p.role !== 'staff' && left(p.face)).sort((a, b) => by(a) - by(b))[0]; },
    /** You have said goodbye. */
    part() { if (talked) letGo(talked); talked = null; },
    /** Whether you are looking at something, so that nobody comes over. */
    busy(on) { mine.busy = on; },
    /** Look at something from here, or back at yourself. */
    peek(id) {
      const s = id && plan.stopAt(id);
      mine.over = id;
      if (s) { const [x, y] = plan.project(...s.at); if (!mine.cam || x < mine.cam.x + 30 || y < mine.cam.y + 40 || x > mine.cam.x + w - 30 || y > mine.cam.y + h - 40) mine.view = plan.frameOn(s.at, w, h); }
    },
    /** Try something on the table. If it is loud, everyone looks. */
    press(loud) {
      if (!you.path.length) begin(you, 'press', 0.7, 'note');
      if (loud && !calm()) for (const p of mine.people) if (p !== you && p.role !== 'seat' && p.role !== 'skater' && !p.path.length) { p.dir = facing(you.x - p.x, you.y - p.y); begin(p, 'idle', 0.9 + random() * 0.8, random() < 0.6 ? '!' : '?'); p.stare = true; }
    },
    /** A number has been called at the raffle. Everyone looks, and most of them clap whoever it was. */
    called(yours) {
      if (yours && !you.path.length) begin(you, 'cheer', 1.6, 'heart');
      if (!calm()) for (const p of mine.people) if (p !== you && p.role !== 'seat' && p.role !== 'skater' && !p.path.length && random() < 0.7) { p.dir = facing(you.x - p.x, you.y - p.y); begin(p, random() < (yours ? 0.6 : 0.3) ? 'cheer' : 'look', 0.9 + random() * 0.8, yours && random() < 0.4 ? '!' : null); }
    },
    /** Who is behind something, as `cast` gives them. */
    hostOf: (id) => mine.people.find((p) => p.id === id),
    /** Somebody who happens to be about. */
    onlookers: (id, n) => mine.people.filter((p) => p.role === 'guest').sort((a, b) => hypot(a.x - you.x, a.y - you.y) - hypot(b.x - you.x, b.y - you.y)).slice(0, n),
    /** Everyone comes to your table. Resolves once they are there. */
    async gather() {
      mine.called = true;
      mine.going = mine.view = mine.over = null;
      const guests = mine.people.filter((p) => p.role === 'guest'), arrived = [], home = plan.stopAt('you').you;
      const come = (p, at, speed, act) => arrived.push(new Promise((done) => send(mine, p, at, speed, () => { begin(p, act, 1 + random(), act === 'wow' ? '!' : null); done(); })));
      const trip = ([x, y], p) => abs(x - p.x) + abs(y - p.y);
      come(you, home, max(2.6, trip(home, you) / 1.5), 'wave');
      for (const q of mine.yours) {
        const [p] = guests.sort((a, b) => trip(q.at, a) - trip(q.at, b)).splice(0, 1);
        if (!p) break;
        settle(p, q);
        come(p, q.at, max(1.3, trip(q.at, p) / 1.7), any(['look', 'talk', 'wow', 'lean']));
      }
      await Promise.race([Promise.all(arrived), new Promise((done) => setTimeout(done, 2800))]);
      await new Promise((done) => setTimeout(done, 650));
    },
  };

  // --- the pointer: click a table to go to it or the floor to walk there, and drag to look around ---
  // hallscreen.js has buttons over the picture, so this listens to everything they share a parent with.
  const area = canvas.parentElement ?? canvas;
  const spot = (e) => { const box = canvas.getBoundingClientRect(); return [((e.clientX - box.left) / box.width) * w + mine.cam.x, ((e.clientY - box.top) / box.height) * h + mine.cam.y]; };
  const over = (e) => plan.tableAt(...spot(e));
  /** Whoever is under a point of the picture and can be talked to, or who brought what is on a table. The nearest covers the others. */
  const personAt = ([x, y]) => (mine.called ? null : mine.people.filter((p) => (p.face || p.id) && p.top && abs(x - p.top[0]) < 11 && y > p.top[1] - 2 && y < plan.project(p.x, p.y)[1] + 3).sort((a, b) => plan.nearness(b.x, b.y) - plan.nearness(a.x, a.y))[0] ?? null);
  const point = (p) => { const to = p?.face ? p : null; if (to !== pointed) { pointed = to; if (!to) onNear?.(null); } };
  let from = null, near = null;
  const hover = (id) => { if (id !== near) { near = id; onOver?.(id); } };
  area.onpointerdown = (e) => { if (mine.cam && !mine.called) from = { x: e.clientX, y: e.clientY, cam: [mine.cam.x, mine.cam.y], moved: false }; };
  area.onpointermove = (e) => {
    if (!from) { const p = e.target === canvas && e.pointerType === 'mouse' && mine.cam ? personAt(spot(e)) : null; point(p); canvas.style.cursor = p ? 'pointer' : ''; return hover(p ? p.id ?? null : e.target === canvas && e.pointerType === 'mouse' && !mine.called ? over(e) : null); }
    const box = canvas.getBoundingClientRect(), dx = e.clientX - from.x, dy = e.clientY - from.y;
    if (!from.moved && hypot(dx, dy) < 8) return;
    // From here on it is a drag, also when it began on a button, which then isn't pressed.
    if (!from.moved) { hover(null); area.setPointerCapture?.(e.pointerId); }
    from.moved = mine.held = true;
    mine.view = [from.cam[0] - (dx / box.width) * w, from.cam[1] - (dy / box.height) * h];
  };
  area.onpointerleave = () => { if (!from) { point(null); hover(null); } };
  area.onpointercancel = area.onpointerup = (e) => {
    const was = from;
    from = null;
    mine.held = false;
    if (!was || was.moved || e.target !== canvas || e.type !== 'pointerup' || mine.called) return;
    const who = personAt(spot(e)), id = who ? who.id : over(e), [x, y] = plan.floorAt(...spot(e));
    if (who?.face) { point(null); hall.meet(who); } else if (id) hall.goTo(id); else if (abs(x) < plan.hall.x && abs(y) < plan.hall.y) hall.walkTo(x, y);
  };
  clearTimeout(beat);
  step();
  return hall;
}
