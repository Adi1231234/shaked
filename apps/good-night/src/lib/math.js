// Small numeric helpers shared across the page.

export const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export const lerp = (a, b, t) => a + (b - a) * t;

/** 0 below edge0, 1 above edge1, a smooth S between. */
export const smoothstep = (edge0, edge1, x) => {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
};

/** Slow start, slow finish: how a star leaves its place and settles into a new one. */
export const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

/** Folds any angle into -180..180, so 179 -> -179 is a 2 degree step, not 358. */
export const wrapDegrees = (deg) => ((((deg + 180) % 360) + 360) % 360) - 180;

/**
 * How far to move toward a target this frame for an exponential ease with the
 * given time constant. Frame-rate independent: 30fps and 120fps feel the same.
 */
export const easeStep = (dtMs, timeConstantMs) => 1 - Math.exp(-dtMs / timeConstantMs);
