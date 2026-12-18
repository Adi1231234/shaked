// Moves the runners share: the arc of a jump and lifting her off the ground.
// The cheer, the leap into the sea and the victory dance are all made of them.

import { tween } from '../lib/motion.js';

/** How high a jump is at t (0..1 of it): up, and back down, `height` at the top. */
export const arc = (t, height) => Math.sin(Math.PI * t) * height;

/**
 * Raises her `up` body units off the ground, name tag and all, and turns her
 * body (not the tag) by `turn`, an SVG transform such as a spin or lying back.
 */
export function lift(parts, up, turn = '') {
  parts.hop.setAttribute('transform', `translate(0 ${(-up).toFixed(1)})`);
  if (turn) parts.turn.setAttribute('transform', turn);
  else parts.turn.removeAttribute('transform');
}

/** How high one jump on the spot goes, in body units. */
export const HOP = 34;

/** One jump on the spot. */
export const hop = (parts, ms = 700, height = HOP) => tween(ms, (t) => lift(parts, arc(t, height)));
