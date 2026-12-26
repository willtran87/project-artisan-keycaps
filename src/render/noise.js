// Repeatable value noise: the same spot and seed always give the same number, 0..1.

const { floor, imul } = Math;

export const hash = (x, y, z, s) => {
  let h = imul(x, 374761393) ^ imul(y, 668265263) ^ imul(z, 1274126177) ^ imul(s, 144665);
  h = imul(h ^ (h >>> 13), 1103515245);
  h = imul(h ^ (h >>> 15), 2246822519 | 0);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};

export const noise = (x, y, z, s) => {
  const ix = floor(x), iy = floor(y), iz = floor(z);
  const f = (t) => t * t * (3 - 2 * t);
  const u = f(x - ix), v = f(y - iy), w = f(z - iz);
  let r = 0;
  for (let c = 0; c < 8; c++) {
    const a = c & 1, b = (c >> 1) & 1, d = c >> 2;
    r += hash(ix + a, iy + b, iz + d, s) * (a ? u : 1 - u) * (b ? v : 1 - v) * (d ? w : 1 - w);
  }
  return r;
};
