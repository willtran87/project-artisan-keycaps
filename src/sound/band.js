// The band. It plays all the music in the game, on instruments made out of plain waves
// and noise, so there are no sound files. What it plays is in film-score.js, tunes.js and
// a file for each of the other genres, which are listed in genres.js.

const ECHO = 2.4, SLICE = 6;                           // seconds, and milliseconds
const NOTE = { C: 0, 'C#': 1, D: 2, Eb: 3, E: 4, F: 5, 'F#': 6, G: 7, Ab: 8, A: 9, Bb: 10, B: 11 };
/** A note's number, as a piano counts them: C4 is 60. */
export const midi = (name) => { const [, n, o] = name.match(/^([A-G][#b]?)(\d)$/); return NOTE[n] + (Number(o) + 1) * 12; };
/** How fast a note swings. It goes by its name or its number. */
export const pitch = (note) => 440 * 2 ** (((typeof note === 'number' ? note : midi(note)) - 69) / 12);

/** The echo of the room, and two seconds of noise. They are the same for every recording of a kind. */
const kept = new Map();
function noises(ctx, echo) {
  const kind = `${ctx.sampleRate}/${echo}`;
  if (kept.has(kind)) return kept.get(kind);
  const made = ctx.createBuffer(2, ctx.sampleRate * echo, ctx.sampleRate), hush = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate), h = hush.getChannelData(0);
  for (let c = 0; c < 2; c++) { const d = made.getChannelData(c); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 3.2; }
  for (let i = 0; i < h.length; i++) h[i] = Math.random() * 2 - 1;
  kept.set(kind, { made, hush });
  return { made, hush };
}

/**
 * A band on any audio context. `hiss` is a little noise, and `thock` is the keyboard from sound.js.
 * `beat` is how long a beat is in seconds, `shift` moves every note up by so many semitones,
 * and `echo` is how long the room rings, in seconds. A long echo takes the longest to record.
 */
export function band({ ctx, out, hiss, beat, shift = 0, echo = ECHO }, thock) {
  const main = ctx.createGain(), room = ctx.createConvolver(), wet = ctx.createGain(), { made, hush } = noises(ctx, echo);
  room.buffer = made;
  wet.gain.value = 0.32;
  main.gain.value = 0.62;
  main.connect(out);
  room.connect(wet).connect(main);

  /** An envelope that swells to `level` over `attack` and dies away by `long`. */
  const env = (t, level, attack, long, send = 0) => {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, level), t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(attack + 0.01, long));
    g.connect(main);
    if (send) { const s = ctx.createGain(); s.gain.value = send; g.connect(s).connect(room); }
    return g;
  };
  /** The same, but it sinks to `keep` of its level by the end of the note, and is then let go. */
  const held = (t, level, attack, long, keep, release, send = 0) => {
    const g = env(t, level, attack, long + release, send), end = t + Math.max(attack + 0.02, long);
    g.gain.cancelScheduledValues(t + attack + 0.001);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, level * keep), end);
    g.gain.exponentialRampToValueAtTime(0.0001, end + release);
    return g;
  };
  const hz = (note) => pitch(note) * 2 ** (shift / 12);
  const go = (node, t, long) => { node.start(t); node.stop(t + long + 0.05); return node; };
  const tone = (t, type, freq, long, to) => { const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(freq, t); go(o, t, long).connect(to); return o; };
  const filter = (type, freq, q = 0.7) => { const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q; return f; };
  const wind = (t, long, to, from = hush) => { const n = ctx.createBufferSource(); n.buffer = from; n.loop = true; go(n, t, long).connect(to); return n; };

  const PLAY = {
    thock: (t, n) => thock({ at: Math.max(0, t - ctx.currentTime), pitch: n.pitch, deep: n.deep, gain: n.gain * 0.8 }),
    kick(t, n) {
      const g = env(t, 0.85 * n.gain, 0.004, 0.34), o = tone(t, 'sine', 128, 0.36, g);
      o.frequency.exponentialRampToValueAtTime(44, t + 0.11);
      thock({ at: Math.max(0, t - ctx.currentTime), deep: 1, pitch: 0.8, gain: 0.45 * n.gain });
    },
    snare(t, n) {
      const f = filter('bandpass', 1900, 0.6);
      f.connect(env(t, 0.32 * n.gain, 0.002, 0.16, 0.5));
      wind(t, 0.18, f);
      thock({ at: Math.max(0, t - ctx.currentTime), deep: 0.35, pitch: 1.15, gain: 0.75 * n.gain });
    },
    hat(t, n) { const f = filter('highpass', 7200); f.connect(env(t, 0.09 * n.gain, 0.001, 0.035)); wind(t, 0.04, f, hiss); },
    bass(t, n) {
      const f = filter('lowpass', 420, 3), g = env(t, 0.42 * n.gain, 0.012, n.long * beat + 0.12);
      f.frequency.setValueAtTime(620, t);
      f.frequency.exponentialRampToValueAtTime(170, t + n.long * beat + 0.1);
      f.connect(g);
      tone(t, 'sawtooth', hz(n.note), n.long * beat + 0.15, f);
      tone(t, 'sine', hz(n.note), n.long * beat + 0.15, g);
    },
    pad(t, n) {
      const long = n.long * beat, f = filter('lowpass', n.bright, 0.5), g = ctx.createGain(), s = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.05 * n.gain, t + Math.min(0.9, long * 0.35));
      g.gain.setValueAtTime(0.05 * n.gain, t + long * 0.7);
      g.gain.linearRampToValueAtTime(0.0001, t + long + 0.5);
      s.gain.value = 0.7;
      f.connect(g).connect(main);
      g.connect(s).connect(room);
      for (const cents of [-7, 6]) tone(t, 'sawtooth', hz(n.note), long + 0.5, f).detune.value = cents;
    },
    box(t, n) {
      const g = env(t, 0.15 * n.gain, 0.002, 1.5, 0.9), f = hz(n.note), bend = ctx.createGain();
      const o = tone(t, 'sine', f, 1.5, g);
      bend.gain.setValueAtTime(f * 1.6, t);
      bend.gain.exponentialRampToValueAtTime(1, t + 0.22);
      tone(t, 'sine', f * 3.01, 0.4, bend);
      bend.connect(o.frequency);
      tone(t, 'sine', f * 2, 0.7, env(t, 0.03 * n.gain, 0.002, 0.7, 0.6));
    },
    ping(t, n) {
      const p = ctx.createStereoPanner(), g = env(t, 0.34 * n.gain, 0.003, 0.38, 0.6);
      g.disconnect(main);
      p.pan.value = n.pan ?? 0;
      g.connect(p).connect(main);
      tone(t, 'triangle', hz(n.note), 0.4, g);
      tone(t + 0.07, 'triangle', hz(n.note) * 1.5, 0.3, g);
    },
    boom(t, n) {
      const o = tone(t, 'sine', 72, 1.9, env(t, 0.8 * n.gain, 0.006, 1.8, 0.4)), f = filter('lowpass', 260);
      o.frequency.exponentialRampToValueAtTime(27, t + 1.3);
      f.connect(env(t, 0.5 * n.gain, 0.004, 0.7, 0.5));
      wind(t, 0.75, f);
    },
    rise(t, n) {
      const long = n.long * beat, f = filter('bandpass', 300, 1.1), g = ctx.createGain();
      f.frequency.setValueAtTime(260, t);
      f.frequency.exponentialRampToValueAtTime(5200, t + long);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.3 * n.gain, t + long);
      g.gain.linearRampToValueAtTime(0, t + long + 0.03);
      f.connect(g).connect(main);
      wind(t, long + 0.05, f);
    },
    hum(t, n) {
      const long = n.long * beat, g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.035 * n.gain, t + 0.8);
      g.gain.setValueAtTime(0.035 * n.gain, t + long - 0.3);
      g.gain.linearRampToValueAtTime(0.0001, t + long);
      g.connect(main);
      tone(t, 'sine', 60, long, g);
      tone(t, 'triangle', 120.4, long, g);
      const f = filter('lowpass', 480);
      f.connect(g);
      wind(t, long, f);
    },
    pour(t, n) {
      // A stream, with a wobble in it that rises as the mould fills up.
      const long = n.long * beat, f = filter('bandpass', 420, 5), g = ctx.createGain(), lfo = ctx.createOscillator(), deep = ctx.createGain();
      f.frequency.setValueAtTime(380, t);
      f.frequency.linearRampToValueAtTime(1250, t + long);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.42 * n.gain, t + 0.25);
      g.gain.setValueAtTime(0.42 * n.gain, t + long * 0.82);
      g.gain.linearRampToValueAtTime(0.0001, t + long);
      lfo.frequency.value = 9.5;
      deep.gain.value = 130;
      go(lfo, t, long).connect(deep).connect(f.frequency);
      f.connect(g).connect(main);
      wind(t, long, f);
    },
    shutter(t, n) { for (const [d, p, a] of [[0, 1.9, 1], [0.055, 1.4, 0.8], [0.12, 2.3, 0.5]]) thock({ at: Math.max(0, t + d - ctx.currentTime), pitch: p, gain: a * n.gain }); const f = filter('highpass', 2600); f.connect(env(t, 0.3 * n.gain, 0.002, 0.09)); wind(t, 0.1, f); },
    tick(t, n) { tone(t, 'square', 2400, 0.02, env(t, 0.05 * n.gain, 0.001, 0.018, 0.8)); },
    heart(t, n) { const o = tone(t, 'sine', 66, 0.24, env(t, 0.8 * n.gain, 0.012, 0.22)); o.frequency.exponentialRampToValueAtTime(38, t + 0.2); },
    loss(t, n) { const o = tone(t, 'square', 220, 0.2, env(t, 0.05 * n.gain, 0.003, 0.18)); o.frequency.exponentialRampToValueAtTime(98, t + 0.17); thock({ at: Math.max(0, t - ctx.currentTime), pitch: 0.62, deep: 1, gain: 0.8 * n.gain }); },
    thud(t, n) { thock({ at: Math.max(0, t - ctx.currentTime), pitch: 0.6, deep: 1, gain: 1.2 * n.gain }); },
    print(t, n) { for (let i = 0; i < 9; i++) { const f = filter('bandpass', 1500 + (i % 3) * 260, 4); f.connect(env(t + i * 0.075, 0.16 * n.gain, 0.003, 0.045)); wind(t + i * 0.075, 0.05, f, hiss); } },
    rip(t, n) { const f = filter('bandpass', 900, 1.4), g = env(t, 0.55 * n.gain, 0.02, 0.62); f.frequency.setValueAtTime(700, t); f.frequency.exponentialRampToValueAtTime(3600, t + 0.55); f.connect(g); wind(t, 0.62, f); },
    flap(t, n) { const f = filter('lowpass', 700); f.connect(env(t, 0.5 * n.gain, 0.008, 0.13)); wind(t, 0.15, f); },
    crowd(t, n) {
      const long = n.long * beat;
      for (const [freq, q, a] of [[560, 1.6, 0.5], [1050, 2.2, 0.42], [2300, 1.8, 0.16]]) {
        const f = filter('bandpass', freq, q), g = ctx.createGain(), lfo = ctx.createOscillator(), deep = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.17 * a * n.gain, t + 0.9);
        g.gain.linearRampToValueAtTime(0.12 * a * n.gain, t + long * 0.7);
        g.gain.linearRampToValueAtTime(0.0001, t + long);
        lfo.frequency.value = 3 + a * 5;
        deep.gain.value = 0.035 * a;
        go(lfo, t, long).connect(deep).connect(g.gain);
        f.connect(g).connect(main);
        g.connect(room);
        wind(t, long, f);
      }
      // A few people who cannot help themselves.
      for (let i = 0; i < 9; i++) {
        const at = t + 0.25 + ((i * 0.77) % (long - 1)), base = 420 + ((i * 131) % 330), g = env(at, 0.028 * n.gain, 0.07, 0.42, 1.2), o = tone(at, 'triangle', base, 0.45, g);
        o.frequency.linearRampToValueAtTime(base * 1.55, at + 0.16);
        o.frequency.linearRampToValueAtTime(base * 1.2, at + 0.42);
      }
    },
    // --- for the season -------------------------------------------------------------------------
    keys(t, n) {
      // An electric piano, not quite in tune.
      const f = hz(n.note), long = n.long * beat, soft = filter('lowpass', n.bright ?? 1900, 0.4), g = held(t, 0.085 * n.gain, 0.006, long, 0.3, 0.22, 0.45), hammer = ctx.createGain();
      hammer.gain.setValueAtTime(f * 1.5, t);
      hammer.gain.exponentialRampToValueAtTime(f * 0.25, t + 0.45);
      soft.connect(g);
      const o = tone(t, 'sine', f, long + 0.25, soft);
      tone(t, 'sine', f, long + 0.25, hammer);
      hammer.connect(o.frequency);
      tone(t, 'sine', f * 4, 0.12, env(t, 0.006 * n.gain, 0.002, 0.11));
      o.detune.value = ((t * 977) % 1 - 0.5) * 9;      // cents
    },
    low(t, n) {
      // A round bass, plucked with a thumb.
      const f = hz(n.note), long = n.long * beat, soft = filter('lowpass', 700, 0.8), g = held(t, 0.062 * n.gain, 0.01, long, 0.45, 0.09);
      soft.frequency.setValueAtTime(900, t);
      soft.frequency.exponentialRampToValueAtTime(260, t + 0.25);
      soft.connect(g);
      tone(t, 'triangle', f, long + 0.12, soft);
      tone(t, 'sine', f * 2, long + 0.12, soft);
      tone(t, 'sine', f, long + 0.12, g);
    },
    pluck(t, n) {
      const f = hz(n.note), soft = filter('lowpass', 2600, 1.2);
      soft.frequency.setValueAtTime(3200, t);
      soft.frequency.exponentialRampToValueAtTime(500, t + 0.22);
      soft.connect(env(t, 0.3 * n.gain, 0.003, 0.42, 0.55));
      tone(t, 'triangle', f, 0.45, soft);
      tone(t, 'sine', f * 2, 0.2, env(t, 0.06 * n.gain, 0.002, 0.18));
    },
    lead(t, n) {
      // Somebody whistling. The wobble comes in once a note has been held for a while.
      const f = hz(n.note), long = n.long * beat, g = held(t, 0.062 * n.gain, 0.045, long * 0.94, 0.72, 0.12, 0.8), soft = filter('lowpass', 2100, 0.5), wobble = ctx.createOscillator(), deep = ctx.createGain();
      soft.connect(g);
      const o = tone(t, 'triangle', f, long + 0.15, soft);
      tone(t, 'sine', f, long + 0.15, soft);
      wobble.frequency.value = 5.1;
      deep.gain.setValueAtTime(0, t);
      deep.gain.setValueAtTime(0, t + 0.22);
      deep.gain.linearRampToValueAtTime(13, t + 0.6);
      go(wobble, t, long + 0.15).connect(deep).connect(o.detune);
    },
    rim(t, n) { const f = filter('bandpass', 1750, 5); f.connect(env(t, 1.4 * n.gain, 0.001, 0.045, 0.35)); wind(t, 0.05, f, hiss); tone(t, 'triangle', 820, 0.04, env(t, 0.26 * n.gain, 0.001, 0.03, 0.3)); },
    shaker(t, n) { const f = filter('bandpass', 6200, 0.9); f.connect(env(t, 0.34 * n.gain, 0.018, 0.075)); wind(t, 0.09, f, hiss); },
    tap(t, n) {
      // A kick drum in the next room, so it is not taken for a key of your own.
      const o = tone(t, 'sine', 105, 0.26, env(t, 0.6 * n.gain, 0.006, 0.24));
      o.frequency.exponentialRampToValueAtTime(46, t + 0.09);
    },
    brush(t, n) { const f = filter('bandpass', 1500, 0.5); f.connect(env(t, 0.36 * n.gain, 0.006, 0.17, 0.5)); wind(t, 0.19, f); tone(t, 'triangle', 190, 0.08, env(t, 0.22 * n.gain, 0.002, 0.07)); },
    // --- for jazz -------------------------------------------------------------------------------
    grand(t, n) {
      // A piano. The higher a part of its sound is, the sooner it is gone.
      const f = hz(n.note), long = Math.max(0.12, n.long * beat), soft = filter('lowpass', Math.min(5200, 1300 + f * 3), 0.4);
      soft.connect(held(t, 0.14 * n.gain, 0.004, long, 0.24, 0.2, 0.4));
      tone(t, 'triangle', f, long + 0.22, soft);
      for (const [times, level, dies] of [[2, 0.05, 0.55], [3, 0.026, 0.3], [4.02, 0.014, 0.16]]) tone(t, 'sine', f * times, dies, env(t, level * n.gain, 0.003, dies, 0.3));
    },
    upright(t, n) {
      // A double bass. The string starts a little flat, and the finger can be heard on it.
      const f = hz(n.note), long = n.long * beat, soft = filter('lowpass', 1200, 0.9), g = held(t, 0.1 * n.gain, 0.009, long, 0.34, 0.1, 0.1), finger = filter('bandpass', 850, 1.2);
      soft.frequency.setValueAtTime(1300, t);
      soft.frequency.exponentialRampToValueAtTime(330, t + 0.2);
      soft.connect(g);
      const o = tone(t, 'sawtooth', f, long + 0.12, soft);
      o.frequency.setValueAtTime(f * 0.965, t);
      o.frequency.exponentialRampToValueAtTime(f, t + 0.045);
      tone(t, 'sine', f, long + 0.12, g);
      finger.connect(env(t, 0.1 * n.gain, 0.002, 0.03));
      wind(t, 0.04, finger, hiss);
    },
    vibes(t, n) {
      // Metal bars, with a fan turning over them.
      const f = hz(n.note), long = Math.max(0.9, n.long * beat + 0.7), g = env(t, 0.2 * n.gain, 0.003, long, 0.55), fan = ctx.createGain(), turn = ctx.createOscillator(), deep = ctx.createGain();
      fan.gain.value = 0.78;
      deep.gain.value = 0.22;
      turn.frequency.value = 5.4;
      go(turn, t, long).connect(deep).connect(fan.gain);
      fan.connect(g);
      tone(t, 'sine', f, long, fan);
      tone(t, 'sine', f * 4, 0.3, env(t, 0.03 * n.gain, 0.002, 0.28, 0.4));
    },
    reed(t, n) {
      // A clarinet, which has every other overtone, as a square wave does.
      const f = hz(n.note), long = n.long * beat, g = held(t, 0.085 * n.gain, 0.035, long * 0.96, 0.8, 0.07, 0.6), soft = filter('lowpass', 1100 + f * 0.9, 0.6), breath = filter('bandpass', 2200, 0.8), wobble = ctx.createOscillator(), deep = ctx.createGain();
      soft.connect(g);
      const o = tone(t, 'square', f, long + 0.1, soft);
      breath.connect(env(t, 0.02 * n.gain, 0.02, 0.12));
      wind(t, 0.14, breath);
      wobble.frequency.value = 5.3;
      deep.gain.setValueAtTime(0, t);
      deep.gain.setValueAtTime(0, t + 0.25);
      deep.gain.linearRampToValueAtTime(14, t + 0.65);
      go(wobble, t, long + 0.1).connect(deep).connect(o.detune);
    },
    ride(t, n) {
      const f = filter('highpass', 5400);
      f.connect(env(t, 0.12 * n.gain, 0.001, 0.4, 0.12));
      wind(t, 0.42, f);
      for (const p of [3170, 4410, 5980]) tone(t, 'sine', p, 0.24, env(t, 0.007 * n.gain, 0.001, 0.22));
    },
    // --- for city pop ---------------------------------------------------------------------------
    slap(t, n) {
      const f = hz(n.note), long = n.long * beat, soft = filter('lowpass', 2400, 3), g = held(t, 0.12 * n.gain, 0.004, long, 0.4, 0.05), thumb = filter('bandpass', 2100, 1);
      soft.frequency.setValueAtTime(2600, t);
      soft.frequency.exponentialRampToValueAtTime(420, t + 0.13);
      soft.connect(g);
      tone(t, 'sawtooth', f, long + 0.08, soft);
      tone(t, 'sine', f, long + 0.08, g);
      thumb.connect(env(t, 0.08 * n.gain, 0.001, 0.02));
      wind(t, 0.03, thumb, hiss);
    },
    glass(t, n) {
      // The other electric piano: bright, and a little out of tune with itself.
      const f = hz(n.note), long = Math.max(0.5, n.long * beat), g = held(t, 0.085 * n.gain, 0.003, long, 0.22, 0.3, 0.6), hammer = ctx.createGain();
      hammer.gain.setValueAtTime(f * 1.1, t);
      hammer.gain.exponentialRampToValueAtTime(f * 0.02, t + 0.2);
      tone(t, 'sine', f * 5, 0.22, hammer);
      for (const cents of [-5, 5]) { const o = tone(t, 'sine', f, long + 0.32, g); o.detune.value = cents; hammer.connect(o.frequency); }
    },
    brass(t, n) {
      const f = hz(n.note), long = n.long * beat, g = held(t, 0.076 * n.gain, 0.022, long, 0.75, 0.09, 0.5), soft = filter('lowpass', 600, 0.8);
      soft.frequency.setValueAtTime(500, t);
      soft.frequency.exponentialRampToValueAtTime(3000, t + 0.07);
      soft.frequency.exponentialRampToValueAtTime(1500, t + 0.3);
      soft.connect(g);
      for (const cents of [-7, 7]) tone(t, 'sawtooth', f, long + 0.12, soft).detune.value = cents;
    },
    strum(t, n) { const f = filter('bandpass', 1700, 0.8); f.connect(env(t, 0.36 * n.gain, 0.002, 0.075, 0.2)); tone(t, 'sawtooth', hz(n.note), 0.09, f); },
    // --- for synthwave --------------------------------------------------------------------------
    arp(t, n) {
      const f = hz(n.note), long = Math.max(0.16, n.long * beat), soft = filter('lowpass', 2400, 5);
      soft.frequency.setValueAtTime(n.bright ?? 2600, t);
      soft.frequency.exponentialRampToValueAtTime(420, t + 0.18);
      soft.connect(env(t, 0.22 * n.gain, 0.003, long + 0.06, 0.5));
      tone(t, 'sawtooth', f, long + 0.08, soft);
    },
    saw(t, n) {
      // A lead synth, two of them side by side. It wobbles once a note has been held for a while.
      const f = hz(n.note), long = n.long * beat, g = held(t, 0.071 * n.gain, 0.014, long, 0.78, 0.16, 0.8), soft = filter('lowpass', 3200, 1), wobble = ctx.createOscillator(), deep = ctx.createGain();
      soft.frequency.setValueAtTime(3600, t);
      soft.frequency.exponentialRampToValueAtTime(1700, t + 0.35);
      soft.connect(g);
      wobble.frequency.value = 5.6;
      deep.gain.setValueAtTime(0, t);
      deep.gain.setValueAtTime(0, t + 0.28);
      deep.gain.linearRampToValueAtTime(12, t + 0.7);
      go(wobble, t, long + 0.2).connect(deep);
      for (const cents of [-8, 8]) { const o = tone(t, 'sawtooth', f, long + 0.2, soft); o.detune.value = cents; deep.connect(o.detune); }
    },
    gated(t, n) {
      // A snare drum in a very large room, whose door is shut at once.
      const f = filter('bandpass', 1500, 0.35), g = ctx.createGain();
      g.gain.setValueAtTime(0.42 * n.gain, t);
      g.gain.exponentialRampToValueAtTime(0.16 * n.gain, t + 0.17);
      g.gain.linearRampToValueAtTime(0, t + 0.2);
      f.connect(g).connect(main);
      wind(t, 0.21, f);
      const o = tone(t, 'triangle', 230, 0.13, env(t, 0.34 * n.gain, 0.001, 0.12));
      o.frequency.exponentialRampToValueAtTime(165, t + 0.09);
    },
    tom(t, n) { const f = hz(n.note), o = tone(t, 'sine', f * 1.7, 0.34, env(t, 0.34 * n.gain, 0.002, 0.32, 0.5)); o.frequency.exponentialRampToValueAtTime(f, t + 0.16); },
    // --- drums that do not sound like a key of your own -------------------------------------------
    punch(t, n) { const o = tone(t, 'sine', 170, 0.28, env(t, 0.62 * n.gain, 0.002, 0.26)); o.frequency.exponentialRampToValueAtTime(48, t + 0.075); },
    crack(t, n) { const f = filter('highpass', 1500, 0.6); f.connect(env(t, 0.28 * n.gain, 0.001, 0.13, 0.3)); wind(t, 0.15, f); const o = tone(t, 'triangle', 260, 0.1, env(t, 0.36 * n.gain, 0.001, 0.09)); o.frequency.exponentialRampToValueAtTime(180, t + 0.05); },
    clap(t, n) { for (const [d, a, dies] of [[0, 0.6, 0.02], [0.012, 0.7, 0.02], [0.025, 1, 0.13]]) { const f = filter('bandpass', 1350, 1.1); f.connect(env(t + d, 0.63 * a * n.gain, 0.001, dies, 0.4)); wind(t + d, dies + 0.02, f); } },
    open(t, n) { const f = filter('highpass', 6400); f.connect(env(t, 0.15 * n.gain, 0.002, 0.17)); wind(t, 0.19, f); },
    // --- for drum and bass ----------------------------------------------------------------------
    sub(t, n) { const f = hz(n.note), long = n.long * beat, g = held(t, 0.2 * n.gain, 0.012, long, 0.8, 0.06); tone(t, 'sine', f, long + 0.08, g); tone(t, 'triangle', f * 2, long + 0.08, env(t, 0.03 * n.gain, 0.012, long + 0.05)); },
    reese(t, n) {
      // Two saws that drift in and out of step, an octave over the sub.
      const f = hz(n.note) * 2, long = n.long * beat, soft = filter('lowpass', 420, 2), g = held(t, 0.11 * n.gain, 0.02, long, 0.85, 0.07);
      soft.frequency.setValueAtTime(380, t);
      soft.frequency.linearRampToValueAtTime(900, t + long * 0.6);
      soft.frequency.linearRampToValueAtTime(420, t + long + 0.05);
      soft.connect(g);
      for (const cents of [-16, 17]) tone(t, 'sawtooth', f, long + 0.1, soft).detune.value = cents;
    },
    stab(t, n) {
      const f = hz(n.note), soft = filter('lowpass', 2400, 1.5);
      soft.frequency.setValueAtTime(2600, t);
      soft.frequency.exponentialRampToValueAtTime(500, t + 0.24);
      soft.connect(env(t, 0.11 * n.gain, 0.003, 0.3, 1.3));
      for (const cents of [-9, 9]) tone(t, 'sawtooth', f, 0.32, soft).detune.value = cents;
    },
    // --- for chiptune, with no echo ---------------------------------------------------------------
    pulse(t, n) {
      // A saw take away the same saw a little later is a pulse. `duty` is how much of the time it is up.
      const f = hz(n.note), long = n.long * beat, g = held(t, 0.065 * n.gain, 0.002, long, 0.55, 0.02), late = ctx.createDelay(0.05), under = ctx.createGain(), wobble = ctx.createOscillator(), deep = ctx.createGain();
      late.delayTime.value = (n.duty ?? 0.25) / f;
      under.gain.value = -1;
      const o = tone(t, 'sawtooth', f, long + 0.03, g);
      o.connect(late).connect(under).connect(g);
      wobble.frequency.value = 6;
      deep.gain.setValueAtTime(0, t);
      deep.gain.setValueAtTime(0, t + 0.24);
      deep.gain.linearRampToValueAtTime(16, t + 0.5);
      go(wobble, t, long + 0.03).connect(deep).connect(o.detune);
    },
    beep(t, n) { const long = n.long * beat; tone(t, 'square', hz(n.note), long + 0.02, held(t, 0.044 * n.gain, 0.002, long, 0.5, 0.015)); },
    tri(t, n) { const long = n.long * beat; tone(t, 'triangle', hz(n.note), long + 0.02, held(t, 0.087 * n.gain, 0.003, long, 0.85, 0.015)); },
    bump(t, n) { const o = tone(t, 'triangle', 190, 0.13, env(t, 0.4 * n.gain, 0.001, 0.12)); o.frequency.exponentialRampToValueAtTime(48, t + 0.09); },
    crunch(t, n) { const f = filter('lowpass', 5200); f.connect(env(t, 0.21 * n.gain, 0.001, 0.11)); wind(t, 0.13, f); },
    blip(t, n) { const f = filter('highpass', 5000); f.connect(env(t, 0.096 * n.gain, 0.001, 0.03)); wind(t, 0.04, f, hiss); },
  };

  return {
    /** Play a note `wait` seconds from now. */
    play(n, wait) { PLAY[n.play]?.(ctx.currentTime + Math.max(0.005, wait), n); },
    instruments: Object.keys(PLAY),
  };
}

/**
 * Record some notes. They start at beat `from / beat`, and ring on after the last one.
 * `strike` is one press of a key, from sound.js. `soft` takes off everything above so many hertz.
 * The recording itself is made away from the page. Getting it ready is not, so that is done a little at a time.
 */
export async function record({ from, notes, beat, shift, soft, echo = ECHO, rate = 44100 }, strike) {
  const long = Math.max(1, ...notes.map((n) => n.at * beat - from + Math.max(2, (n.long ?? 0) * beat + 0.7))) + echo;
  const ctx = new OfflineAudioContext(2, Math.ceil(long * rate), rate), hiss = ctx.createBuffer(1, rate / 4, rate), d = hiss.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  let out = ctx.destination;
  if (soft) { out = ctx.createBiquadFilter(); out.type = 'lowpass'; out.frequency.value = soft; out.Q.value = 0.3; out.connect(ctx.destination); }
  let since = performance.now();
  const players = band({ ctx, out, hiss, beat, shift, echo }, (how) => strike(ctx, out, hiss, how));
  for (const n of notes) {
    players.play(n, n.at * beat - from);
    if (performance.now() - since > SLICE) { await new Promise((go) => setTimeout(go)); since = performance.now(); }
  }
  return ctx.startRendering();
}
