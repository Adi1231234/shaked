// Smooth 2D value noise and its fractal sum (fbm): the wisps and knots that
// make painted gas look like gas instead of round blobs. Seeded by a lattice
// hash, so it is the same on every visit.

function hash(x, y, seed) {
  let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(seed, 2147483647);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

const fade = (t) => t * t * (3 - 2 * t);

export function valueNoise(x, y, seed = 0) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = fade(x - ix);
  const fy = fade(y - iy);
  const a = hash(ix, iy, seed);
  const b = hash(ix + 1, iy, seed);
  const c = hash(ix, iy + 1, seed);
  const d = hash(ix + 1, iy + 1, seed);
  return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
}

/** 0..1, finer octaves at half the weight each. */
export function fbm(x, y, seed = 0, octaves = 4) {
  let sum = 0;
  let weight = 0.5;
  let norm = 0;
  for (let o = 0; o < octaves; o++) {
    sum += valueNoise(x, y, seed + o * 17) * weight;
    norm += weight;
    weight *= 0.5;
    x *= 2.03;
    y *= 2.03;
  }
  return sum / norm;
}
