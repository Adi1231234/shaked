// Small numeric helpers shared by the scene, the runners and the celebration.

export const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

const toRgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const toHex = (rgb) => `#${rgb.map((c) => Math.round(c).toString(16).padStart(2, '0')).join('')}`;

/** Blends two #rrggbb colours. */
export const mixColor = (a, b, t) => {
  const [ra, rb] = [toRgb(a), toRgb(b)];
  return toHex(ra.map((c, i) => lerp(c, rb[i], t)));
};

/** A repeatable random sequence, so the stars sit in the same place every visit. */
export function seeded(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export const pick = (list, random = Math.random) => list[Math.floor(random() * list.length)];

/** Multiply blend of two #rrggbb colours, the way light tints a landscape. */
export const multiply = (a, b) => {
  const [ra, rb] = [toRgb(a), toRgb(b)];
  return toHex(ra.map((c, i) => (c * rb[i]) / 255));
};
