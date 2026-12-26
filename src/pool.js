// The workers that work out shapes and pictures, shared by everything on a page: caps on
// show (render.js), caps on a keyboard (seated.js), the cap in your hand (hand.js) and
// keyboards you can turn (turnboard.js). What they do is in pool-worker.js. Each of them has
// to load every sculpt there is, which takes seconds and a lot of memory, so there are few.
//
// Whole shapes are slow work: a long space bar takes seconds. They wait in one line, and what
// somebody is looking at goes to the front of it. The first worker never does any, so there is
// always one that can follow a pointer.
//
// No answer gets lost, because the page would show an empty place for good. A worker only gets slow work once it has
// loaded. One that can't load, or that says nothing for too long, is replaced, and what it still owed is done after all.

const { max, min } = Math;

/** How many workers a computer with so many cores gets. */
export const crew = (cores) => max(3, min(9, (cores >> 1) + 1));
export const WORKERS = crew(globalThis.navigator?.hardwareConcurrency ?? 4);

const START = 6;                       // how many load straight away. The rest come one by one, when there is work for them
const HUSH = 250;                      // ms after somebody last turned something before work ahead goes on
const BANDS = 8;                       // the most workers that share one picture
const SILENT = 30000;                  // ms without an answer to slow work before a worker is given up
const AGAIN = [300, 1000, 3000, 10000, 30000];   // ms before loading is tried again, longer each time

const team = [];                       // { w: null while there is none, warm: has it loaded?, slow: is it on slow work?, owes: number of a job -> { job, done }, lost: times in a row that it failed }
const homes = new Map();               // sculpt -> the worker that remembers its shape
let line = [];                         // slow work nobody has started on
let jobs = 0, lately = -Infinity, later = 0;

function load(t) {
  const w = t.w = new Worker(new URL('./pool-worker.js', import.meta.url), { type: 'module' });
  w.onmessage = ({ data: { job, answer, failed } }) => {
    if (t.w !== w) return;
    if (!job) { t.warm = true; t.lost = 0; pump(); return; }       // it has loaded
    const owed = t.owes.get(job);
    t.owes.delete(job);
    owed?.done(answer, failed);
  };
  w.onerror = () => { if (t.w === w && !t.warm) replace(t); };
  for (const [n, { job }] of t.owes) w.postMessage({ ...job, job: n });
}

/** Put a new worker in the place of one that is no use. It gets the questions about whatever somebody is turning. Slow work goes to the others. */
function replace(t) {
  t.w.terminate();
  Object.assign(t, { w: null, warm: false });
  setTimeout(load, AGAIN[min(t.lost++, AGAIN.length - 1)], t);
  for (const [n, { job, done }] of t.owes) if (job === t.slow) { t.owes.delete(n); done(null, true); }
}

function hire() {
  const t = { w: null, warm: false, slow: null, owes: new Map(), lost: 0 };
  team.push(t);
  load(t);
  return t;
}

/** One more worker, unless there are enough or one is still loading. Several loading at once hold each other up. */
const grow = () => (team.length < WORKERS && team.every((t) => t.warm) ? hire() : null);

function ask(t, job, done) {
  t.owes.set(++jobs, { job, done });
  t.w?.postMessage({ ...job, job: jobs });
}
const send = (t, job) => new Promise((done) => { ask(t, job, done); });

/** Start loading. Without this the first piece of work does it. */
export function open() { while (team.length < min(START, WORKERS)) hire(); }

// --- slow work ------------------------------------------------------------------------------

function pump() {
  clearTimeout(later);
  while (line.length) {
    if (!line[0].urgent) {
      // Work ahead leaves one worker free, so whatever is clicked next starts at once.
      if (team.filter((t) => t.slow).length >= max(1, WORKERS - 2)) return;
      const wait = lately + HUSH - performance.now();
      if (wait > 0) { later = setTimeout(pump, wait); return; }
    }
    while (team.length < 2) hire();
    const idle = team.filter((t, i) => i && t.warm && !t.slow), t = idle.find((o) => o !== line[0].tried) ?? idle[0];
    if (!t) { grow(); return; }          // whoever is ready first takes it
    start(t, line.shift());
  }
}

/** Slow work that fails is tried once more, by another worker if there is one. That one gets all the time it needs. */
function start(t, job) {
  const quiet = job.tried ? 0 : setTimeout(replace, SILENT, t);
  quiet.unref?.();                       // tests don't wait for it
  t.slow = job.ask;
  ask(t, job.ask, (answer, failed) => {
    clearTimeout(quiet);
    t.slow = null;
    const again = failed && !job.tried;
    if (again) { job.tried = t; line.unshift(job); }
    pump();
    if (!again) job.done(answer);
  });
}

/** Put work in the line: { ask: what the worker is told, urgent, done }. `done` gets the answer, or null if it could not be worked out. */
export function add(job) {
  // The latest click goes first. Before any worker is ready there were no clicks, only a page being filled from the top.
  if (!job.urgent) line.push(job);
  else line.splice(team.some((t) => t.warm) ? 0 : line.filter((j) => j.urgent).length, 0, job);
  pump();
}

/** Somebody is looking now. If nobody has started on it, it goes first. */
export function hurry(job) {
  job.urgent = true;
  if (line.includes(job)) line = [job, ...line.filter((j) => j !== job)];
  pump();
}

/** Take work out of the line again, and answer with what was taken. */
export function drop(test) {
  const out = line.filter(test);
  line = line.filter((j) => !out.includes(j));
  return out;
}

// --- following a pointer ------------------------------------------------------------------------

const free = () => team.filter((t) => t.warm && !t.slow);

/** Ask the first worker, which draws the stock keys. */
export function first(job) {
  lately = performance.now();
  return send(team[0] ?? hire(), job);
}

/** Share out one picture. Every worker that is free does every `of`th row, starting at `from`. */
export function split(job) {
  lately = performance.now();
  grow();
  const who = free().slice(0, BANDS);
  if (!who.length) who.push(team[0]);
  return Promise.all(who.map((t, from) => send(t, { ...job, from, of: who.length })));
}

/** Ask the worker that remembers this sculpt, or else the one with the least to do. */
export function home(job) {
  lately = performance.now();
  grow();
  let t = homes.get(job.sculpt);
  if (!t || t.slow) {
    t = free().filter((o) => o !== team[0]).sort((a, b) => a.owes.size - b.owes.size)[0];
    if (t) homes.set(job.sculpt, t); else t = team[0];
  }
  return send(t, job);
}
