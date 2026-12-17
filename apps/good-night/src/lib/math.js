// Small numeric helpers shared by the motion code.

export const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

/** Folds any angle into -180..180, so 179 -> -179 is a 2 degree step, not 358. */
export const wrapDegrees = (deg) => ((((deg + 180) % 360) + 360) % 360) - 180;

/**
 * How far to move toward a target this frame for an exponential ease with the
 * given time constant. Frame-rate independent: 30fps and 120fps feel the same.
 */
export const easeStep = (dtMs, timeConstantMs) => 1 - Math.exp(-dtMs / timeConstantMs);
