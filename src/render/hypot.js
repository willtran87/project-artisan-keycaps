// Math.hypot guards against numbers far bigger and smaller than any in this game, which makes
// it slow, and a cap's shape calls it millions of times. This one doesn't. The pictures come out
// the same. Import it before anything that takes hypot out of Math.

const exact = Math.hypot, { sqrt } = Math;

Math.hypot = function hypot(a, b, c) {
  switch (arguments.length) {
    case 3: return sqrt(a * a + b * b + c * c);
    case 2: return sqrt(a * a + b * b);
    default: return exact(...arguments);
  }
};
