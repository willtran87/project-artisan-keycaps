// The people at the meetup, standing behind your keyboard. They come from
// crowd.bin (see tools/hall.mjs) and only watch: the verdict is season.js's.

import { colours, findLive, drawLive, fairyLights, lightAt, mix, paintPlanes, unpack } from '../room/room-paint.js';
import { dice, hash } from '../season/chance.js';
import { calm } from '../ui/motion.js';
import { cast } from '../room/looks.js';
import { wearing } from '../room/wardrobe.js';
import { asset } from '../assets.js';

const FRAME = 1000 / 14, STEP = 38, EDGE = 34;        // art pixels between neighbours, and from the end of the row
/** How many people there is room for in `w` art pixels, and how many of them are in the front row. */
export const roomFor = (w) => { const front = Math.max(2, Math.floor((w - 2 * EDGE) / STEP) + 1); return { n: front * 2 - 1, front }; };
export const CROWD = { h: 86 };                       // art pixels shown above the keyboard
const { sin, floor, round, max, min, abs, random } = Math;
const any = (list) => list[floor(random() * list.length)];

/** Fetch one of the baked files. */
export async function fetched(name, packed = true) {
  const file = await fetch(asset(name));
  if (!file.ok) throw new Error(`${name}: ${file.status}`);
  return unpack(await (packed ? new Response(file.body.pipeThrough(new DecompressionStream('gzip'))) : file).arrayBuffer());
}
let file = null;
const load = () => (file ??= fetched('crowd.bin'));

/** Someone in one pose, as a canvas. */
function portrait(F, person, pose, kit) {
  if (person.art[pose]) return person.art[pose];
  const p = wearing(F, pose, person.look.wear), c = document.createElement('canvas'), image = new ImageData(p.w, p.h);
  c.width = p.w;
  c.height = p.h;
  const palette = colours(kit, person.look), light = lightAt(0).map((l, i) => (i === 2 ? l : { ...l, power: l.power * (person.back ? 0.62 : 1) }));
  paintPlanes(p, F.mats, palette, light, image.data);
  drawLive(p, findLive(p, F.mats), { screen: null, chat: null, sky: null, clock: null, fairy: fairyLights(kit, 0) }, 0, image.data);
  c.getContext('2d').putImageData(image, 0, 0);
  return (person.art[pose] = c);
}

/** How far down a portrait the head or the hat begins. */
function crownOf(c) {
  const { data, width, height } = c.getContext('2d').getImageData(0, 0, c.width, c.height);
  for (let y = 0; y < height; y++) { let n = 0; for (let x = 0; x < width; x++) if (data[(y * width + x) * 4 + 3]) n++; if (n > 3) return y; }
  return 0;
}

/** Somebody from `cast`, or the player, in one pose, from the chest up. */
export async function portraitOf(person, pose, kit) {
  return portrait(await load(), Object.assign(person, { art: person.art ?? {} }), pose, kit);
}

// What people do in each mood, and how long for. `stirred` is for when a zone of your board lights up.
const ACTS = {
  watch: ['watch', 'watch', 'aside', 'down', 'smile'], judge: ['watch', 'down', 'down', 'smile', 'aside'], stirred: ['wow', 'wow', 'photo', 'point', 'clap', 'smile'],
  cheer: ['cheer', 'cheer', 'clap', 'photo', 'cheer', 'wow', 'smile'], easy: ['smile', 'watch', 'smile', 'photo', 'down', 'clap'], aside: ['bored', 'aside', 'bored', 'down'],
};

/**
 * Fill a canvas with a crowd. `mood()` is asked on every frame and says 'watch',
 * 'judge' while your board is being scored, 'cheer' when it has enough Clout and 'easy'
 * when it hasn't, or 'aside', which only the opening has, and which most of them do not stay for. The same seed always brings the
 * same people. `by` is how many canvas pixels one art pixel covers, and `arriving` has
 * them walk up first. While they judge, canvas.dataset.lit counts what has been scored. `folk` says who they are, as
 * { look } for each that there is room for. Once they are there, canvas.crowd can find somebody's head and have them talk.
 */
export async function gather(canvas, { kit, seed, mood, by = 1, arriving = false, folk = null }) {
  let F;
  try { F = await load(); } catch (e) { console.warn('Nobody came to the meetup.', e); return; }
  const ctx = canvas.getContext('2d'), w = canvas.width / by, h = canvas.height / by, d = dice(hash(`${seed}/places`)), middle = w / 2;
  // Evenly spaced from edge to edge, with the back row looking between the heads in front.
  const { n: all, front } = roomFor(w), gap = (w - 2 * EDGE) / (front - 1);
  const people = (folk ?? cast(kit, seed, all)).map((one, k) => {
    const back = k < front - 1, i = back ? k : k - front + 1, n = back ? front - 1 : front;
    const x = round(EDGE + (i + (back ? 0.5 : 0)) * gap - 46 + (i && i < n - 1 ? d.in(-3, 3) : 0)), side = x + 46 < middle ? -1 : 1;
    // Everyone comes from their own side. The ones who stay for a bad board are near the middle of the front.
    return { ...one, back, x, side, off: arriving && !calm() ? side * (middle - abs(x + 46 - middle) + 70 + d.in(0, 60)) : 0, y: (back ? 2 : 17) + d.int(0, 5), beat: d.in(0, 6), stays: !back && abs(i - (n - 1) / 2) < 1.6, goes: 0.5 + d.in(0, 1.5), act: 'watch', since: 0, until: d.in(0, 1.5), art: {} };
  });
  canvas.crowd = {
    wide: w,
    /** Where the top of somebody's head is, in art pixels, or null while they are still on their way. */
    head(i) { const p = people[i]; return !p || abs(p.off) > 6 ? null : { x: p.x + p.off + 46, y: p.y + (h - CROWD.h) + (p.crown ??= crownOf(portrait(F, p, 'watch', kit))) }; },
    /** They have something to say, for so many seconds. */
    talk(i, seconds) { const t = performance.now() / 1000; Object.assign(people[i], { act: people[i].beat > 3 ? 'point' : 'smile', since: t, until: t + seconds, talks: t + min(1.6, seconds) }); },
  };
  let was = '', lit = 0, from = 0, last = performance.now() / 1000;
  (function step() {
    if (!canvas.isConnected) return;
    const now = mood(), t = performance.now() / 1000, dt = min(0.12, t - last), quiet = calm(), scored = Number(canvas.dataset.lit ?? 0);
    last = t;
    if (now !== was) { was = now; from = t; for (const p of people) p.until = min(p.until, t + (p.beat / 6) * 0.35); }
    const stirred = scored > lit;
    lit = scored;
    ctx.imageSmoothingEnabled = false;
    ctx.setTransform(by, 0, 0, by, 0, 0);
    ctx.clearRect(0, 0, w, h);
    for (const p of people) {
      const start = (act, seconds) => Object.assign(p, { act, since: t, until: t + seconds });
      if (stirred && !(p.talks > t) && random() < 0.5) start(any(ACTS.stirred), 0.55 + random() * 0.5);
      else if (t > p.until) start(any(ACTS[now]), 0.9 + random() * 1.6);
      let pose = p.act, y = p.y, flip = false;
      const leaving = now === 'aside' && !p.stays && (quiet || t - from > p.goes), age = t - p.since;
      if (quiet) {
        if (leaving) continue;
        p.off = 0;
        pose = now === 'cheer' ? (floor(p.beat) % 3 ? 'cheer' : 'smile') : now === 'aside' ? 'bored' : now === 'easy' ? 'smile' : 'watch';
      } else {
        if (leaving) p.off += p.side * dt * (95 + p.beat * 9); else if (p.off) p.off = p.side * max(0, abs(p.off) - dt * (190 + p.beat * 16));
        if (abs(p.off) > w) continue;
        if (p.off) { pose = 'leave'; y -= floor(t * 7 + p.beat) % 2; flip = leaving ? p.side > 0 : p.side < 0; }
        else {
          if (pose === 'cheer') y -= max(0, round(sin(t * 9 + p.beat) * 6));
          else if (pose === 'clap') pose = floor(t * 7 + p.beat) % 2 ? 'clapA' : 'clapB';
          else if (pose === 'wow') y -= age < 0.12 ? 3 : 0;
          else y += sin(t * 1.6 + p.beat) > 0.4 ? 1 : 0;
          if (p.talks > t) y -= floor(t * 7) % 2;
          if (now === 'cheer' && pose !== 'cheer') y -= max(0, round(sin(t * 9 + p.beat) * 2));
          flip = p.beat > 3 && ['aside', 'point', 'down'].includes(pose);       // half of them do it the other way round
        }
      }
      if (pose === 'clap') pose = 'clapA';
      const art = portrait(F, p, pose, kit), x = round(p.x + p.off), top = y + (h - CROWD.h);
      ctx.setTransform(flip ? -by : by, 0, 0, by, flip ? (x * 2 + art.width) * by : 0, 0);
      ctx.drawImage(art, x, top);
      ctx.setTransform(by, 0, 0, by, 0, 0);
      if (pose === 'photo' && !quiet && age > 0.25 && age < 0.38) { ctx.fillStyle = '#ffffff'; for (const [a, b] of [[17, 1], [1, 17], [9, 3], [3, 9], [5, 5]]) ctx.fillRect(x + 46 - floor(a / 2), top + 28 - floor(b / 2), a, b); }
    }
    setTimeout(() => requestAnimationFrame(step), quiet ? 400 : FRAME);
  })();
}
