// Every position the player can be drawn in. tools/room.mjs bakes each one, and
// src/room/moves.js strings them together into moves.
//
// Positions are measured from the middle of the stool: x to the player's right,
// y the way they face, z up. The desk's edge is 0.235 in front and its top is at
// 0.6. Without a `turn` the player faces the desk, which is away from you.
//
// turn   swivels the stool               hop    lifts the whole player off it
// lean   shoulders forward               sway   shoulders to the right
// bob    shoulders and head up           shrug  shoulders alone up
// head   turns the head to the left      up     tips the head back
// tilt   head towards the right shoulder nod    drops the head
// hands  [left, right]                   elbows the same, if they should not rest by the desk
// feet   the same                        mug    [x, y, z, tip], if they are holding it
// board  [x, y, z, tip], if they are holding their keyboard: tipped back, its keys face them, and forward, you
// face   { eyes, mouth, brows: [lift, worry], tears, gaze: [x, z] }

const { PI } = Math;
const both = (x, y, z) => [[-x, y, z], [x, y, z]];

const KEYS = [-0.09, 0.38, 0.67], MOUSE = [0.33, 0.4, 0.668];
const LAP = { hands: both(0.1, 0.24, 0.55), elbows: both(0.215, 0.09, 0.64) };
const OUT = -2.6;                                  // the turn that brings the player round to you

const smile = { eyes: 'open', mouth: 'smile' }, joy = { eyes: 'happy', mouth: 'laugh' }, glum = { eyes: 'open', mouth: 'frown', brows: [0, 1] };
const facing = (pose) => ({ turn: OUT, up: 0.2, ...LAP, face: smile, ...pose });

// --- at the desk ---------------------------------------------------------------------------

const desk = {
  typeA: { hands: [[-0.09, 0.375, 0.685], [0.08, 0.4, 0.668]] },
  typeB: { hands: [[-0.06, 0.4, 0.668], [0.1, 0.375, 0.688]], bob: 0.006 },
  typeC: { hands: [[-0.13, 0.385, 0.69], [0.04, 0.4, 0.668]], head: 0.1, tilt: 0.04, bob: 0.004 },
  typeD: { hands: [[-0.04, 0.39, 0.668], [0.14, 0.385, 0.692]], head: -0.12, tilt: -0.04, bob: 0.01 },
  windup: { hands: [KEYS, [0.25, 0.2, 1.12]], elbows: [[-0.215, 0.17, 0.635], [0.3, 0.06, 0.88]], up: 0.12, lean: -0.02, bob: 0.014, head: -0.1 },
  press: { hands: [KEYS, [0.19, 0.42, 0.662]], elbows: [[-0.215, 0.17, 0.635], [0.28, 0.22, 0.73]], lean: 0.06, nod: 0.02, head: -0.1 },

  idle: { hands: [KEYS, MOUSE], bob: -0.006 },
  breathe: { hands: [KEYS, MOUSE], bob: 0.004, shrug: 0.006 },
  scroll: { hands: [KEYS, [0.29, 0.425, 0.668]], bob: -0.004, head: -0.16 },
  look: { hands: [KEYS, MOUSE], head: -0.55, lean: 0.05, nod: 0.01 },
  peer: { hands: [KEYS, MOUSE], head: -0.5, lean: 0.12, nod: 0.03, up: 0.06 },
  chat: { hands: [KEYS, MOUSE], head: 0.62 },
  chatty: { hands: [KEYS, MOUSE], head: 0.78, tilt: -0.14, lean: 0.03, bob: 0.008 },
  admire: { ...LAP, head: -0.4, up: 0.42, lean: -0.05, bob: 0.01 },

  tenseA: { hands: both(0.03, 0.37, 0.86), elbows: both(0.2, 0.32, 0.655), lean: 0.12, shrug: 0.03, nod: 0.03, head: -0.45 },
  tenseB: { hands: both(0.03, 0.37, 0.86), elbows: both(0.2, 0.32, 0.655), lean: 0.12, shrug: 0.036, nod: 0.036, head: -0.45, sway: 0.012 },
  jolt: { hands: both(0.3, 0.2, 0.98), elbows: both(0.27, 0.06, 0.82), shrug: 0.04, lean: -0.05, hop: 0.035, head: -0.45, up: 0.1 },

  bopA: { hands: [[-0.15, 0.36, 0.7], [0.15, 0.37, 0.655]], tilt: 0.2, sway: 0.022 },
  bopB: { hands: [[-0.15, 0.37, 0.655], [0.15, 0.36, 0.7]], tilt: -0.2, sway: -0.022 },
  bopC: { hands: [[-0.15, 0.37, 0.655], [0.15, 0.37, 0.655]], up: -0.22, nod: 0.03, bob: -0.01 },

  scratchA: { hands: [KEYS, [0.14, -0.02, 1.18]], elbows: [[-0.215, 0.17, 0.635], [0.36, 0.05, 1.0]], tilt: -0.18 },
  scratchB: { hands: [KEYS, [0.09, -0.05, 1.215]], elbows: [[-0.215, 0.17, 0.635], [0.35, 0.04, 1.03]], tilt: -0.22, bob: 0.004 },
  loungeA: { hands: both(0.09, -0.12, 1.03), elbows: both(0.34, -0.03, 1.05), lean: -0.08, up: 0.2 },
  loungeB: { hands: both(0.09, -0.12, 1.038), elbows: both(0.35, -0.02, 1.07), lean: -0.085, up: 0.24, bob: 0.01 },
  reachUp: { hands: both(0.2, 0.08, 1.12), elbows: both(0.29, 0.03, 0.9), up: 0.12, bob: 0.012 },
  stretchA: { hands: both(0.05, -0.02, 1.36), elbows: both(0.23, -0.02, 1.14), up: 0.34, lean: -0.06, bob: 0.03, shrug: 0.03 },
  stretchB: { hands: [[0.05, -0.01, 1.35], [0.15, -0.01, 1.33]], elbows: [[-0.16, -0.02, 1.17], [0.31, -0.02, 1.1]], up: 0.3, lean: -0.05, sway: 0.05, tilt: 0.14, bob: 0.026, shrug: 0.03 },

  dozeA: { hands: [KEYS, MOUSE], up: -0.3, nod: 0.035, lean: 0.02, bob: -0.01 },
  dozeB: { hands: [KEYS, MOUSE], up: -0.55, nod: 0.08, lean: 0.05, tilt: 0.12, bob: -0.02 },
  dozeC: { hands: [KEYS, MOUSE], up: -0.72, nod: 0.12, lean: 0.08, tilt: 0.24, bob: -0.026 },
  wake: { hands: both(0.24, 0.27, 0.8), elbows: both(0.26, 0.1, 0.7), shrug: 0.045, bob: 0.03, up: 0.14, hop: 0.02, head: -0.2 },

  slump: { hands: [[0.07, 0.4, 0.645], [-0.07, 0.43, 0.65]], elbows: both(0.24, 0.36, 0.645), lean: 0.17, nod: 0.24, head: -0.5 },
  slumpB: { hands: [[0.07, 0.4, 0.645], [-0.07, 0.43, 0.65]], elbows: both(0.24, 0.36, 0.645), lean: 0.165, nod: 0.226, head: -0.5, shrug: 0.012 },
  slumpC: { hands: [[0.07, 0.4, 0.645], [-0.07, 0.43, 0.65]], elbows: both(0.24, 0.36, 0.645), lean: 0.17, nod: 0.24, head: -0.95, tilt: 0.1 },
  thud: { hands: [[0.07, 0.4, 0.645], [-0.07, 0.43, 0.65]], elbows: both(0.25, 0.36, 0.645), lean: 0.18, nod: 0.258, head: -0.5, shrug: 0.02 },
  topple: { hands: both(0.16, 0.36, 0.72), elbows: both(0.25, 0.2, 0.7), lean: 0.1, nod: 0.09, up: -0.25, head: -0.3 },
  poundA: { hands: both(0.2, 0.24, 1.1), elbows: both(0.31, 0.06, 0.94), lean: -0.02, up: 0.16, bob: 0.02, shrug: 0.03 },
  poundB: { hands: both(0.19, 0.38, 0.655), elbows: both(0.27, 0.2, 0.74), lean: 0.1, up: -0.1, nod: 0.05 },
};

// --- the mug, which stands at [0.74, 0.37] ---------------------------------------------------

const side = { turn: -1.35, face: smile };
const drink = {
  reach: { hands: [KEYS, [0.69, 0.36, 0.665]], elbows: [[-0.215, 0.17, 0.635], [0.42, 0.2, 0.74]], sway: 0.08, lean: 0.05, tilt: 0.12, head: -0.8 },
  lift: { ...side, hands: [[-0.1, 0.24, 0.55], [0.08, 0.3, 0.79]], elbows: [[-0.215, 0.09, 0.64], [0.25, 0.12, 0.69]], mug: [0.01, 0.32, 0.8, 0] },
  sipA: { ...side, hands: [[-0.1, 0.24, 0.55], [0.07, 0.3, 0.925]], elbows: [[-0.215, 0.09, 0.64], [0.26, 0.17, 0.78]], mug: [0, 0.312, 0.94, 0.35], up: 0.08, face: { eyes: 'shut', mouth: 'none' } },
  sipB: { ...side, hands: [[-0.1, 0.24, 0.55], [0.07, 0.3, 1.02]], elbows: [[-0.215, 0.09, 0.64], [0.28, 0.17, 0.86]], mug: [0, 0.318, 1.045, 0.95], up: 0.36, lean: -0.02, face: { eyes: 'shut', mouth: 'none' } },
  ahh: { ...side, hands: [[-0.1, 0.24, 0.55], [0.08, 0.3, 0.77]], elbows: [[-0.215, 0.09, 0.64], [0.25, 0.12, 0.68]], mug: [0.01, 0.32, 0.78, 0], up: 0.16, bob: 0.014, face: { eyes: 'happy', mouth: 'laugh' } },
};

// --- the keyboard, picked up off the desk and shown to you -------------------------------------

const LOOKING = { eyes: 'half', mouth: 'smile' };
const carry = {
  grab: { hands: both(0.235, 0.4, 0.655), elbows: both(0.27, 0.18, 0.68), lean: 0.05, nod: 0.03, up: -0.1 },
  boardUp: { hands: both(0.24, 0.32, 0.8), elbows: both(0.27, 0.1, 0.7), up: -0.08, board: [0, 0.34, 0.83, 0.35] },
  boardTurn: { turn: -1.35, hands: both(0.24, 0.32, 0.76), elbows: both(0.27, 0.1, 0.68), head: -0.35, bob: 0.008, board: [0, 0.34, 0.79, 0.2], face: smile },
  boardA: facing({ hands: both(0.24, 0.3, 0.76), elbows: both(0.27, 0.1, 0.68), up: -0.14, nod: 0.02, board: [0, 0.33, 0.8, -0.35], face: LOOKING }),
  boardB: facing({ hands: [[-0.24, 0.3, 0.79], [0.24, 0.3, 0.73]], elbows: both(0.27, 0.1, 0.68), up: -0.08, tilt: 0.12, bob: 0.006, board: [0, 0.33, 0.8, -0.55], face: smile }),
  boardC: facing({ hands: both(0.24, 0.3, 0.84), elbows: both(0.28, 0.1, 0.74), up: 0.14, bob: 0.01, board: [0, 0.33, 0.88, -0.95], face: { eyes: 'happy', mouth: 'laugh' } }),
};

// --- over the shoulder, and round on the stool -----------------------------------------------

const round = {
  peek: { hands: [KEYS, [0.2, 0.25, 0.62]], turn: -0.55, head: -1.35, up: 0.12, face: smile },
  peekShut: { hands: [KEYS, [0.2, 0.25, 0.62]], turn: -0.55, head: -1.35, up: 0.12, face: { eyes: 'shut', mouth: 'smile' } },
  yawnA: { ...LAP, turn: -0.75, head: -0.95, up: 0.34, shrug: 0.03, bob: 0.016, face: { eyes: 'shut', mouth: 'big', brows: [0.006, 0.6] } },
  yawnB: { hands: [[-0.1, 0.24, 0.55], [-0.02, 0.25, 0.95]], elbows: [[-0.215, 0.09, 0.64], [0.22, 0.22, 0.82]], turn: -0.75, head: -0.95, up: 0.22, shrug: 0.02, face: { eyes: 'shut', mouth: 'none', brows: [0.006, 0.6] } },
  rub: { hands: [[-0.1, 0.24, 0.55], [0.03, 0.245, 1.03]], elbows: [[-0.215, 0.09, 0.64], [0.25, 0.24, 0.9]], turn: -0.75, head: -0.95, up: 0.02, tilt: 0.1, face: { eyes: 'shut', mouth: 'flat' } },
  nervesA: { hands: both(0.035, 0.27, 0.905), elbows: both(0.17, 0.2, 0.72), turn: -0.75, head: -1.0, up: 0.06, shrug: 0.03, face: { eyes: 'open', mouth: 'none', brows: [0.004, 1.2], gaze: [-0.006, 0] }, feet: [[-0.1, 0.25, 0.09], [0.1, 0.25, 0.09]] },
  nervesB: { hands: both(0.035, 0.27, 0.913), elbows: both(0.17, 0.2, 0.726), turn: -0.75, head: -1.0, up: 0.06, shrug: 0.036, bob: 0.006, face: { eyes: 'open', mouth: 'none', brows: [0.004, 1.2], gaze: [0.007, 0] }, feet: [[-0.1, 0.25, 0.09], [0.1, 0.27, 0.125]] },

  turn1: { hands: both(0.14, 0.26, 0.66), turn: -0.8, head: -0.5, up: 0.06, bob: 0.006, face: smile },
  turn2: { ...LAP, turn: -1.55, head: -0.45, up: 0.12, bob: 0.012, face: smile },
  turn3: { ...LAP, turn: -2.25, head: -0.3, up: 0.18, bob: 0.006, face: smile },
  droop1: { hands: both(0.14, 0.26, 0.62), turn: -0.8, head: -0.3, up: -0.12, nod: 0.05, lean: 0.05, face: glum },
  droop2: { ...LAP, turn: -1.55, head: -0.25, up: -0.06, nod: 0.05, lean: 0.05, face: glum },
  droop3: { ...LAP, turn: -2.25, head: -0.15, up: 0.02, nod: 0.05, lean: 0.05, face: glum },

  // The cat sleeps behind the player, to the left.
  cat1: { hands: both(0.14, 0.26, 0.62), turn: 0.85, head: 0.35, face: smile },
  cat2: { ...LAP, turn: 1.6, head: 0.5, face: smile },
  catA: { hands: [[-0.1, 0.24, 0.55], [0.08, 0.46, 0.6]], elbows: [[-0.215, 0.09, 0.64], [0.2, 0.26, 0.66]], turn: 2.25, head: 0.8, up: 0.04, lean: 0.1, nod: 0.02, tilt: 0.12, face: { eyes: 'open', mouth: 'smile' } },
  catB: { hands: [[-0.1, 0.24, 0.55], [0.02, 0.47, 0.63]], elbows: [[-0.215, 0.09, 0.64], [0.19, 0.27, 0.68]], turn: 2.25, head: 0.8, up: 0.04, lean: 0.1, nod: 0.02, tilt: -0.08, face: { eyes: 'happy', mouth: 'laugh' } },
};
// All the way round, holding on to the seat with both feet off the floor.
for (let i = 0; i < 8; i++) round[`spin${i}`] = { hands: both(0.2, 0.06, 0.46), elbows: both(0.27, -0.05, 0.63), feet: both(0.11, 0.42, 0.2), turn: (-i * PI) / 4, up: 0.16, lean: -0.03, tilt: 0.08, face: joy };

// --- facing you ----------------------------------------------------------------------------------

const YELL = { eyes: 'happy', mouth: 'big' }, KICK = both(0.13, 0.4, 0.2);
const front = {
  hello: facing({}),
  helloShut: facing({ face: { eyes: 'shut', mouth: 'smile' } }),
  waveA: facing({ hands: [[-0.1, 0.24, 0.55], [0.36, 0.1, 1.12]], elbows: [[-0.215, 0.09, 0.64], [0.29, 0.05, 0.87]], tilt: 0.1, face: { eyes: 'open', mouth: 'laugh', brows: [0.006, 0] } }),
  waveB: facing({ hands: [[-0.1, 0.24, 0.55], [0.25, 0.1, 1.18]], elbows: [[-0.215, 0.09, 0.64], [0.29, 0.05, 0.88]], tilt: 0.14, bob: 0.006, face: { eyes: 'open', mouth: 'laugh', brows: [0.006, 0] } }),
  wink: facing({ tilt: 0.16, bob: 0.006, face: { eyes: ['open', 'happy'], mouth: 'smirk', brows: [0.004, 0] } }),

  crouch: facing({ hands: both(0.2, 0.2, 0.72), elbows: both(0.29, 0.0, 0.72), lean: 0.05, nod: 0.05, up: 0.06, face: { eyes: 'tight', mouth: 'grit' } }),
  cheerA: facing({ hands: both(0.36, 0.08, 1.14), elbows: both(0.29, 0.05, 0.89), bob: 0.01, face: joy }),
  cheerB: facing({ hands: both(0.31, 0.08, 1.28), elbows: both(0.3, 0.05, 0.99), bob: 0.04, up: 0.28, face: YELL }),
  cheerC: facing({ hands: both(0.27, 0.08, 1.31), elbows: both(0.3, 0.05, 1.02), bob: 0.03, hop: 0.1, up: 0.3, feet: KICK, face: YELL }),
  danceA: facing({ hands: [[-0.33, 0.14, 1.16], [0.24, 0.24, 0.74]], elbows: [[-0.3, 0.06, 0.93], [0.31, 0.06, 0.72]], sway: 0.05, tilt: 0.2, bob: 0.01, face: joy, feet: [[-0.1, 0.25, 0.09], [0.12, 0.36, 0.14]] }),
  danceB: facing({ hands: [[-0.24, 0.24, 0.74], [0.33, 0.14, 1.16]], elbows: [[-0.31, 0.06, 0.72], [0.3, 0.06, 0.93]], sway: -0.05, tilt: -0.2, bob: 0.01, face: joy, feet: [[-0.12, 0.36, 0.14], [0.1, 0.25, 0.09]] }),
  pumpA: facing({ hands: [[-0.2, 0.18, 0.66], [0.22, 0.2, 0.76]], elbows: [[-0.27, 0.0, 0.7], [0.32, -0.02, 0.76]], lean: 0.05, nod: 0.03, tilt: 0.08, up: 0.1, face: { eyes: 'tight', mouth: 'grit', brows: [-0.004, -0.8] } }),
  pumpB: facing({ hands: [[-0.2, 0.18, 0.66], [0.24, 0.13, 1.2]], elbows: [[-0.27, 0.0, 0.7], [0.31, 0.07, 0.94]], hop: 0.03, bob: 0.02, tilt: -0.1, face: YELL }),
  nodA: facing({ up: 0.02, nod: 0.02, face: { eyes: 'happy', mouth: 'smile' } }),
  nodB: facing({ up: 0.3, bob: 0.008, face: { eyes: 'happy', mouth: 'laugh' } }),

  slyA: facing({ hands: [[-0.035, 0.26, 0.72], [0.035, 0.27, 0.75]], elbows: both(0.24, 0.12, 0.67), tilt: 0.12, nod: 0.01, up: 0.1, face: { eyes: 'half', mouth: 'smirk', brows: [0, -1.2] } }),
  slyB: facing({ hands: [[-0.035, 0.27, 0.75], [0.035, 0.26, 0.72]], elbows: both(0.24, 0.12, 0.68), tilt: 0.12, nod: 0.01, up: 0.1, shrug: 0.02, bob: 0.008, face: { eyes: 'half', mouth: 'smirk', brows: [0.006, -1.2] } }),
  wowA: facing({ hands: both(0.165, 0.18, 0.93), elbows: both(0.24, 0.2, 0.73), up: 0.24, bob: 0.01, face: { eyes: 'wide', mouth: 'oh', brows: [0.012, 0.2] } }),
  wowB: facing({ hands: both(0.17, 0.18, 0.95), elbows: both(0.25, 0.18, 0.76), up: 0.3, bob: 0.02, hop: 0.045, feet: both(0.1, 0.31, 0.12), face: { eyes: 'wide', mouth: 'big', brows: [0.014, 0.2] } }),
  puzzledA: facing({ hands: [[0.12, 0.22, 0.68], [0.05, 0.27, 0.87]], elbows: [[-0.2, 0.14, 0.65], [0.2, 0.22, 0.69]], tilt: 0.22, face: { eyes: 'open', mouth: 'flat', brows: [0.006, 0.9], gaze: [-0.007, 0.008] } }),
  puzzledB: facing({ hands: [[0.12, 0.22, 0.68], [0.05, 0.27, 0.87]], elbows: [[-0.2, 0.14, 0.65], [0.2, 0.22, 0.69]], tilt: -0.2, bob: 0.006, face: { eyes: 'open', mouth: 'oh', brows: [0.008, 0.9], gaze: [0.007, 0.008] } }),
  shrug: facing({ hands: both(0.39, 0.17, 0.82), elbows: both(0.27, 0.05, 0.67), shrug: 0.05, tilt: 0.16, face: { eyes: 'shut', mouth: 'flat', brows: [0.012, 0.6] } }),
  hopeA: facing({ hands: both(0.026, 0.27, 0.82), elbows: both(0.21, 0.13, 0.68), up: 0.26, shrug: 0.02, face: { eyes: 'tight', mouth: 'wobble' } }),
  hopeB: facing({ hands: both(0.026, 0.27, 0.834), elbows: both(0.21, 0.13, 0.69), up: 0.26, shrug: 0.026, bob: 0.008, sway: 0.008, face: { eyes: 'tight', mouth: 'wobble' } }),

  sadA: facing({ hands: both(0.23, 0.12, 0.5), elbows: both(0.235, 0.04, 0.64), nod: 0.05, lean: 0.04, up: 0.12, face: glum }),
  sadB: facing({ hands: both(0.23, 0.12, 0.49), elbows: both(0.235, 0.04, 0.63), nod: 0.06, lean: 0.045, up: 0.08, face: { eyes: 'shut', mouth: 'frown', brows: [0, 1.2] } }),
  sobA: facing({ hands: both(0.2, 0.2, 0.55), elbows: both(0.24, 0.05, 0.65), up: 0.34, shrug: 0.03, bob: 0.006, face: { eyes: 'tight', mouth: 'wail', tears: 1 } }),
  sobB: facing({ hands: both(0.2, 0.2, 0.54), elbows: both(0.24, 0.05, 0.64), up: 0.28, shrug: 0.0, bob: -0.01, tilt: 0.06, face: { eyes: 'tight', mouth: 'wail', tears: 2 } }),
  palmA: facing({ hands: [[-0.1, 0.24, 0.55], [0.0, 0.285, 1.035]], elbows: [[-0.215, 0.09, 0.64], [0.16, 0.29, 0.79]], nod: 0.04, up: 0.0, lean: 0.03, face: { eyes: 'shut', mouth: 'frown' } }),
  palmB: facing({ hands: [[-0.1, 0.24, 0.55], [-0.03, 0.28, 1.035]], elbows: [[-0.215, 0.09, 0.64], [0.14, 0.29, 0.79]], nod: 0.044, up: 0.0, head: 0.22, lean: 0.03, face: { eyes: 'shut', mouth: 'frown' } }),
  grump: facing({ hands: [[0.13, 0.2, 0.7], [-0.13, 0.22, 0.73]], elbows: both(0.24, 0.14, 0.69), nod: 0.02, up: 0.08, shrug: 0.02, face: { eyes: 'half', mouth: 'frown', brows: [-0.004, -1.3], puffed: true } }),
  grumpB: facing({ hands: [[0.13, 0.2, 0.7], [-0.13, 0.22, 0.73]], elbows: both(0.24, 0.14, 0.69), nod: 0.02, up: 0.1, head: 0.5, shrug: 0.03, face: { eyes: 'shut', mouth: 'frown', brows: [-0.004, -1.3], puffed: true } }),
};

export const POSES = { ...desk, ...drink, ...carry, ...round, ...front };
/** What the room itself is drawn with. Everything else is saved as what changes from this. */
export const RESTING = 'typeA';
