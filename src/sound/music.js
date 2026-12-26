// Music for the season. play.js says which tune fits what is on the screen, and it goes
// round until another one is wanted. Every genre has its own tune for each screen, and the
// player picks the genre. They are listed in genres.js.
//
// Like the film's score, a tune is recorded in memory a few bars at a time, away from the
// page, and then played back. The second time round it is all there already.

import { record } from './band.js';
import { LOUDEST, speaker, strike } from './sound.js';
import { keyOf, partsOf } from './tunes.js';
import { GENRES, genreOf } from './genres.js';

const SAVE = 'grail-season-music', GENRE = 'resin-lyfe-genre';
const RATE = 24000, ECHO = 1.6, READY = 2;             // samples a second, and two times in seconds: the echo, and how far to plan ahead
const OUT = 0.8, IN = 1.8, SWAP = 0.6;                 // seconds: a tune dies away, the next one comes up, and it does so when you only pick another genre
const MUFFLED = 420, CLEAR = 20000;                     // Hz: how much of it comes through a door, and all of it. Nothing recorded at RATE is higher
const LOW = 0.3;                                       // how loud it is under something else

let level = 3;                                         // steps, like the volume. The middle leaves room for the keys
try { const kept = localStorage.getItem(SAVE); if (kept !== null) level = Math.min(LOUDEST, Math.max(0, Number(kept) || 0)); } catch { /* no storage: the middle will do */ }

let genre = GENRES[0];
try { genre = genreOf(localStorage.getItem(GENRE)); } catch { /* no storage: the first will do */ }

let want = null, low = false, deck = null, bus = null, door = null, timer = null, leaving = 0, quiet = 0;       // since when a scene is ending, and when the last tune will be gone

export const musicVolume = () => level;                // 0 is off
export function setMusic(steps) {
  level = Math.min(LOUDEST, Math.max(0, steps));
  try { localStorage.setItem(SAVE, String(level)); } catch { /* not remembered */ }
  balance(0.05);
  tick();
}

export const musicGenre = () => genre;                 // one of GENRES
/** Play another genre. What is on the screen stays, so its tune in the new one takes over. */
export function setGenre(id) {
  genre = genreOf(id);
  try { localStorage.setItem(GENRE, genre.id); } catch { /* not remembered */ }
  tick();
}
export const nextGenre = () => setGenre(GENRES[(GENRES.indexOf(genre) + 1) % GENRES.length].id);

/** The tune for what is on the screen now, or null for none. `week` picks the key it is in. */
export function playTune(id, week = 1) {
  want = id && { id, shift: keyOf(week) };
  leaving = 0;
  if (want && !timer) timer = setInterval(tick, 250);
  tick();
}
/**
 * The scene is ending, so let the music die away. The next playTune brings its own back up out of the silence.
 * If you know which tune that will be, say so: then it is ready in time, or this one just goes on if it is the same.
 * `out` and `rise` are how many seconds each of them takes, if not as usual.
 */
export function endTune(id, week = 1, { out = OUT, rise = IN } = {}) {
  const next = id && { id, shift: keyOf(week) };
  if (!deck || (next && sameTune(deck, next))) return;
  leaving = performance.now();
  if (deck.begun) deck.fade(0, out);
  if (next) coming = start(next, deck.ctx, rise);
  coming?.tick(false);
}
/** There is a door between you and the music. It opens after `shut` seconds, and `long` seconds later you hear all of it. */
export function throughDoor(shut, long) {
  if (!door) return;
  const f = door.frequency, t = door.context.currentTime;
  f.cancelScheduledValues(t);
  f.setValueAtTime(CLEAR, t);
  f.exponentialRampToValueAtTime(MUFFLED, t + 0.15);
  f.setValueAtTime(MUFFLED, t + shut);
  f.exponentialRampToValueAtTime(CLEAR, t + shut + long);
}
/** Turn the music down under something that should be heard, and up again after it. */
export function hushMusic(on) {
  if (on === low) return;
  low = on;
  balance(on ? 0.12 : 0.6);
}
/** The name of the tune that goes with this screen. */
export const nowPlaying = () => (want ? genre.tunes()[want.id].name : null);

const gainOf = () => (level / LOUDEST) ** 1.6 * (low ? LOW : 1);
function balance(slow) { bus?.gain.setTargetAtTime(gainOf(), bus.context.currentTime, slow); }

/**
 * How loud a tune is on its way from one level to another, `t` from 0 to 1. Ears count in steps, not in amounts, so a
 * straight line would sound like nothing for a while and then like a drop.
 */
export const swell = (from, to, t) => (Math.sqrt(from) + (Math.sqrt(to) - Math.sqrt(from)) * Math.min(1, Math.max(0, t))) ** 2;

const sameTune = (a, b) => a.id === b.id && a.shift === b.shift && a.kind === genre;
let coming = null;                                     // the tune of the next scene, being recorded while this one ends

/** One tune going round and round. It is silent until `fade` brings it up, which it does by itself from its first note, `rise` seconds long. */
function start({ id, shift }, ctx, rise = IN) {
  const kind = genre, tune = kind.tunes()[id], parts = partsOf(tune).map((p) => ({ ...p, sound: null })), out = ctx.createGain(), playing = new Set(), each = parts[1].from;
  let at = null, next = 0, busy = false;                // when the next part is due, and which one it is
  let way = { from: 0, to: 0, at: 0, long: 1 };         // where the loudness is going
  const loud = (t) => swell(way.from, way.to, (t - way.at) / way.long);
  out.gain.value = 0;
  out.connect(bus);
  return {
    id, shift, kind, ctx,
    get begun() { return at !== null; },
    /** On its way out, or out. */
    get gone() { return at !== null && way.to === 0; },
    /** Go to `to` times how loud it should be, starting at `from` on the audio clock. */
    fade(to, long, from = ctx.currentTime) {
      way = { from: loud(from), to: to * tune.gain, at: from, long };
      out.gain.cancelScheduledValues(from);
      out.gain.setValueAtTime(way.from, from);
      for (let i = 1; i <= 12; i++) out.gain.linearRampToValueAtTime(loud(from + (long * i) / 12), from + (long * i) / 12);
      if (!to) quiet = Math.max(quiet, from + long);
    },
    /** Record what is missing, one part at a time, and plan what is next. With `play` false it only gets ready. */
    tick(play = true) {
      const missing = parts.findIndex((_, i) => !parts[(next + i) % parts.length].sound);
      if (!busy && missing >= 0) {
        const part = parts[(next + missing) % parts.length];
        busy = true;
        record({ ...part, beat: tune.beat, shift, soft: tune.soft, echo: ECHO, rate: RATE }, strike).then((sound) => { part.sound = sound; busy = false; })
          .catch((e) => { console.warn('The music could not be recorded, so there is none.', e); clearInterval(timer); });     // `busy` stays on, so it does not try for ever
      }
      if (!play) return;
      const now = ctx.currentTime, first = Math.max(now, quiet) + 0.05;        // not before the last one has died away
      while (parts[next].sound && (at ?? first) < now + READY) {
        if (at === null) this.fade(1, rise, first);
        at = Math.max(at ?? first, now + 0.05);        // late, if it had to wait for the recording
        const node = ctx.createBufferSource();
        node.buffer = parts[next].sound;
        node.connect(out);
        node.start(at);
        node.onended = () => playing.delete(node);
        playing.add(node);
        at += each;
        next = (next + 1) % parts.length;
      }
    },
    /** Die away in `long` seconds, unless it is doing so already, and be gone. */
    stop(long = OUT) {
      if (at !== null && way.to) this.fade(0, long);
      const end = at === null ? ctx.currentTime : way.at + way.long;
      for (const node of playing) node.stop(Math.max(end, ctx.currentTime) + 0.05);
      setTimeout(() => out.disconnect(), Math.max(0, end - ctx.currentTime) * 1000 + 200);
    },
  };
}

/** Bring what is playing in line with what is wanted, and keep it going. */
function tick() {
  const s = speaker(), on = want && level > 0 && s;    // there is no speaker before the first key press, or with the sound off
  if (leaving && on && performance.now() - leaving < 5000) { coming?.tick(false); if (deck?.begun) deck.tick(); return; }
  const picked = deck && on && deck.id === want.id && deck.shift === want.shift && deck.kind !== genre;       // the same scene in another genre
  if (deck && (!on || !sameTune(deck, want))) { deck.stop(picked ? SWAP : OUT); deck = null; }
  if (coming && (!on || !sameTune(coming, want))) { coming.stop(); coming = null; }
  if (!on) return;
  if (!bus) { bus = s.ctx.createGain(); bus.gain.value = gainOf(); door = s.ctx.createBiquadFilter(); door.type = 'lowpass'; door.Q.value = 0.5; door.frequency.value = CLEAR; bus.connect(door).connect(s.knob); }
  deck ??= coming ?? start(want, s.ctx, picked ? SWAP : IN);
  coming = null;
  if (deck.gone) deck.fade(1, IN);                     // it was sent away, but it is wanted after all
  deck.tick();
}

// Nobody wants music from a tab they cannot see.
document.addEventListener('visibilitychange', () => {
  const s = deck && speaker();
  if (s) { if (document.hidden) s.ctx.suspend(); else s.ctx.resume(); }
});
