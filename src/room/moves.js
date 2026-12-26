// What the player does, as strings of poses. The poses are drawn in tools/poses.mjs and
// src/room/room.js plays them. Nothing here touches the page.

export const TICK = 1000 / 12;                        // how long a pose is held, unless it says otherwise

const again = (n, poses) => Array(n).fill(poses).join(' ');
const TYPING = 'typeA typeC typeB typeD typeA typeB typeD typeC';

/**
 * poses   in order; `cheerB*3` is held for three ticks
 * round   the player turns round to you for it, and back again afterwards
 * first   what happens before turning round, if they were at the desk
 * low     they turn with their head down
 * then    the move that follows it by itself, until something else happens
 * still   the one pose that stands for the whole move when animation is off
 * fx      what is drawn over it, and the poses it is drawn over
 * A list of these is taken in turn, so that a run of wins does not look the same each time.
 */
export const MOVES = {
  // --- at the desk
  type: { poses: again(2, TYPING), still: 'typeA' },
  look: { poses: 'look*4 peer*9 look*4', still: 'look' },
  enter: { poses: `${TYPING} windup*3 press*5 idle*2`, still: 'press', fx: { bang: 'press' } },
  hope: { round: true, first: 'typeA typeB windup*2 press*3', poses: `hello*2 ${again(5, 'hopeA*2 hopeB*2')} hello*3`, still: 'hopeA', fx: { sweat: 'hopeA hopeB' } },
  tense: { poses: `jolt*2 ${again(12, 'tenseA tenseB')}`, still: 'tenseA', fx: { sweat: 'tenseA tenseB' } },

  // --- your keyboard is off the desk, for as long as you have it up on the page
  hold: { poses: 'grab*4 boardUp*4 boardTurn*3 boardA*14 boardC*10', then: 'show', still: 'boardA', fx: { sparks: 'boardC' } },
  show: { poses: 'boardA*22 boardB*14 boardA*10 boardC*16', then: 'show', still: 'boardA', fx: { sparks: 'boardC' } },
  putDown: { poses: 'boardTurn*3 boardUp*3 grab*4 idle*3', still: 'idle' },

  // --- something good
  cheer: [
    { round: true, first: 'jolt*3', poses: `crouch*3 cheerC*3 cheerA*2 ${again(3, 'cheerB*2 cheerC*2 cheerA*2')} spin3 spin4 spin5 spin6 spin7 spin0 spin1 spin2 spin3 cheerB*4 wink*7 hello*3`, still: 'cheerB', fx: { shock: 'jolt', sparks: 'cheerA cheerB cheerC' } },
    { round: true, first: 'jolt*3', poses: `crouch*3 cheerC*3 ${again(4, 'danceA*3 danceB*3')} crouch*2 cheerC*3 cheerB*4 nodB*3 nodA*3 hello*3`, still: 'cheerB', fx: { shock: 'jolt', notes: 'danceA danceB', sparks: 'cheerB cheerC' } },
    { round: true, first: 'jolt*3', poses: `wowA*5 wowB*3 crouch*2 ${again(3, 'pumpA*2 pumpB*3')} cheerC*3 cheerB*3 cheerA*2 cheerB*3 waveB*3 hello*3`, still: 'cheerB', fx: { shock: 'jolt', sparks: 'wowB pumpB cheerB cheerC' } },
  ],
  yes: [
    { round: true, poses: 'pumpA*3 pumpB*4 pumpA*2 pumpB*4 nodA*2 nodB*3 nodA*2 hello*3', still: 'pumpB', fx: { sparks: 'pumpB' } },
    { round: true, poses: 'nodB*2 danceA*3 danceB*3 danceA*3 danceB*3 wink*7 hello*3', still: 'danceA', fx: { notes: 'danceA danceB' } },
  ],
  wow: { round: true, first: 'jolt*2', poses: 'wowA*5 wowB*2 wowA*4 helloShut*1 wowA*4 wowB*2 cheerA*3 cheerB*3 hello*4', still: 'wowA', fx: { shock: 'jolt', sparks: 'wowA wowB cheerB' } },
  sly: { round: true, poses: `${again(5, 'slyA*2 slyB*2')} wink*6 hello*2`, still: 'slyA', fx: { sparks: 'wink' } },

  // --- something bad
  slump: [
    { first: 'jolt*4', poses: `topple*2 thud*3 slumpB slump*5 ${again(2, 'slumpB*7 slump*7')} slumpC*8 slumpB*3`, still: 'slump', fx: { shock: 'jolt', bang: 'thud', cloud: 'slump slumpB slumpC' } },
    { round: true, low: true, first: 'jolt*4', poses: `sadA*6 sadB*3 ${again(5, 'sobA*2 sobB*2')} sadB*5 sadA*3`, still: 'sadA', fx: { shock: 'jolt', tears: 'sobA sobB', cloud: 'sadA sadB sobA sobB' } },
    { round: true, low: true, first: 'jolt*4', poses: `sadB*3 ${again(3, 'palmA*3 palmB*3')} shrug*7 sadA*4`, still: 'palmA', fx: { shock: 'jolt', cloud: 'sadA sadB palmA palmB' } },
  ],
  // Walking away from a cap you won is worse.
  despair: { first: 'jolt*4', poses: `${again(3, 'poundA*2 poundB*3')} poundA*4 topple*2 slump*4 ${again(3, 'slumpB*7 slump*7')}`, still: 'slump', fx: { shock: 'jolt', bang: 'poundB', steam: 'poundA poundB', cloud: 'slump slumpB' } },
  grump: { round: true, low: true, poses: 'grump*6 grumpB*7 grump*5 grumpB*5 sadB*3', still: 'grump', fx: { steam: 'grump grumpB' } },
  puzzled: { round: true, poses: 'puzzledA*8 puzzledB*8 puzzledA*5 shrug*8 hello*2', still: 'puzzledA', fx: { dots: 'puzzledA puzzledB' } },

  // --- left alone
  breathe: { poses: 'idle*8 breathe*9 idle*3', still: 'idle' },
  scroll: { poses: 'scroll*2 idle*2 scroll*2 idle*5 scroll*2 idle*3', still: 'idle' },
  line: { poses: `${TYPING} idle*4 typeA typeC typeB idle*6`, still: 'idle' },
  chat: { poses: 'chat*8 chatty*6 chat*4 chatty*4 chat*7 idle*2', still: 'chat' },
  bop: { poses: again(5, 'bopA*3 bopC*2 bopB*3 bopC*2'), still: 'bopA', fx: { notes: 'bopA bopB bopC' } },
  scratch: { poses: `look*3 ${again(4, 'scratchA*2 scratchB*2')} scratchA*4 idle*3`, still: 'scratchA', fx: { dots: 'scratchA scratchB' } },
  lounge: { poses: `reachUp*2 ${again(3, 'loungeA*9 loungeB*9')} reachUp*2 idle*2`, still: 'loungeA' },
  stretch: { poses: 'reachUp*2 stretchA*8 stretchB*8 stretchA*6 reachUp*2 breathe*4', still: 'stretchA' },
  sip: { poses: 'look*2 reach*5 lift*4 sipA*4 sipB*9 sipA*3 ahh*10 lift*3 reach*4 idle*3', still: 'sipA' },
  yawn: { poses: 'turn1*2 yawnA*5 yawnB*9 yawnA*2 rub*3 peekShut*2 rub*4 peek*4 idle*2', still: 'yawnB' },
  doze: { poses: 'dozeA*8 dozeB*7 dozeA*3 dozeB*7 dozeC*22 wake*4 look*5 idle*3', still: 'dozeC', fx: { zeds: 'dozeB dozeC', shock: 'wake' } },
  spin: { poses: `${again(2, 'spin0 spin1 spin2 spin3 spin4 spin5 spin6 spin7')} spin0 idle*4`, still: 'idle' },
  cat: { poses: 'chat*4 cat1*2 cat2*2 catA*6 catB*3 catA*3 catB*3 catA*3 catB*6 cat2*2 cat1*2 idle*2', still: 'catA', fx: { hearts: 'catA catB' } },
  admire: { poses: 'admire*22 breathe*3', still: 'admire', fx: { shelf: 'admire' } },
  peek: { poses: 'turn1*2 peek*8 peekShut*1 peek*7 peekShut*1 peek*3 idle*2', still: 'peek' },
  wave: { round: true, poses: `hello*4 ${again(4, 'waveA*2 waveB*2')} helloShut*1 hello*5 wink*6 hello*3`, still: 'waveA' },
  nerves: { poses: `turn1*2 ${again(9, 'nervesA*2 nervesB*2')} idle*2`, still: 'nervesA', fx: { sweat: 'nervesA nervesB' } },
};

const TURN = ['turn1', 'turn2', 'turn3'], DROOP = ['droop1', 'droop2', 'droop3'];
const read = (poses = '') => poses.split(' ').filter(Boolean).map((p) => { const [name, ticks] = p.split('*'); return { name, ticks: +(ticks ?? 1) }; });
const plain = (names) => names.map((name) => ({ name, ticks: 1 }));

const FRONT = new Set(Object.values(MOVES).flat().filter((m) => m.round).flatMap((m) => read(m.poses).map((p) => p.name)));
/** Is the player facing you in this pose? */
export const isRound = (pose) => FRONT.has(pose);

/** A move from start to end, as [{ name, ticks }], for a player who is in the pose `from` now. */
export function sequence(move, from) {
  const round = isRound(from), turns = plain(move.low ? DROOP : TURN), back = [...turns].reverse();
  if (move.round) return [...(round ? [] : [...read(move.first), ...turns]), ...read(move.poses), ...back];
  return [...(round ? back : read(move.first)), ...read(move.poses)];
}

/** How long a sequence lasts, in milliseconds. */
export const lasts = (list) => list.reduce((sum, p) => sum + p.ticks, 0) * TICK;

/** The pose it has reached after so many milliseconds, or null once it is over. */
export function poseAt(list, ms) {
  let left = ms / TICK;
  for (const p of list) if ((left -= p.ticks) < 0) return p.name;
  return null;
}

/** Which effects go with a pose. */
export const effects = (move, pose) => Object.entries(move.fx ?? {}).filter(([, poses]) => poses.split(' ').includes(pose)).map(([name]) => name);

/**
 * What to do next when nothing is happening. `about` says how it is:
 * time  0 for the afternoon to 1 for the small hours     title  is this the title screen?
 * caps  how many are on the shelf    ping  is something on in the chat?    worried  do you owe anybody money?
 * away  is the cat somewhere the player can't reach?
 * `last` is what they did before this, which they will not do again at once.
 */
export function pastime({ time = 0, title, caps = 0, ping, worried, away }, last, random = Math.random) {
  const late = time > 0.6, small = time > 0.85;
  const likes = {
    breathe: 7, scroll: 2.5, line: 2, chat: ping ? 6 : 2, bop: worried ? 0.5 : 2.5, scratch: 1.2, lounge: worried ? 0 : 1.2, stretch: late ? 2 : 0.8,
    sip: 1.8, yawn: late ? 2.5 : 0, doze: small ? 3 : 0, spin: worried || small ? 0 : 0.7, cat: away ? 0 : 1.5, admire: caps ? 1.5 : 0, peek: title ? 2 : 1.6, wave: title ? 3 : 0, nerves: worried ? 5 : 0,
  };
  // They always sit still for a moment between two things.
  if (last !== 'breathe') return 'breathe';
  delete likes.breathe;
  let at = random() * Object.values(likes).reduce((a, b) => a + b, 0);
  for (const [name, n] of Object.entries(likes)) if ((at -= n) < 0) return name;
  return 'scroll';
}
