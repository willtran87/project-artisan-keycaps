// Repeatable chance: the same seed always gives the same draws.

export const rng = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

/** A whole number from any text. */
export function hash(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return (h ^ (h >>> 13)) >>> 0;
}

export function dice(seed) {
  const r = rng(seed);
  return {
    next: r,
    in: (a, b) => a + r() * (b - a),
    int: (a, b) => a + Math.floor(r() * (b - a + 1)),
    pick: (list) => list[Math.floor(r() * list.length)],
    odds: (p) => r() < p,
  };
}

// A season keeps its place in its own chance, so a reloaded save carries on the same way.

export function rand(S) {
  S.rng = (S.rng + 0x6d2b79f5) | 0;
  let t = Math.imul(S.rng ^ (S.rng >>> 15), 1 | S.rng);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
export const between = (S, a, b) => a + rand(S) * (b - a);
export const oneOf = (S, list) => list[Math.floor(rand(S) * list.length)];
export function weighted(S, list) {
  let ticket = rand(S) * list.reduce((a, e) => a + e.weight, 0);
  return list.find((e) => (ticket -= e.weight) < 0) ?? list[0];
}
