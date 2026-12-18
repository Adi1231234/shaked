// Moves the runners share: the arc of a jump and lifting her off the ground.
// The cheer, the leap into the sea and the victory dance are all made of them.

import { tween } from '../lib/motion.js';

/** How high a jump is at t (0..1 of it): up, and back down, `height` at the top. */
export const arc = (t, height) => Math.sin(Math.PI * t) * height;

/** Raises her `up` body units off the ground, then applies `extra` (a turn, a spin). */
export function lift(parts, up, extra = '') {
  parts.hop.setAttribute('transform', `translate(0 ${(-up).toFixed(1)}) ${extra}`.trim());
}

/** One jump on the spot. */
export const hop = (parts, ms = 700, height = 34) => tween(ms, (t) => lift(parts, arc(t, height)));
