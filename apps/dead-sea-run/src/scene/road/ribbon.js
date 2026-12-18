// A strip that follows the road and narrows with distance - the asphalt, its
// centre dashes and the golden trail behind them are all ribbons.

import { polygon } from '../../lib/svg.js';

// Points along the whole road: enough that a tight bend looks round.
const STEPS = 360;

/** The outline of the road between fractions f0 and f1, `width` units wide up close. */
export function outline(road, f0, f1, width, offset = 0) {
  const steps = Math.max(2, Math.ceil((f1 - f0) * STEPS));
  const left = [];
  const right = [];
  for (let i = 0; i <= steps; i++) {
    const { x, y, normal, scale } = road.at(f0 + ((f1 - f0) * i) / steps);
    const half = (width / 2) * scale;
    const shift = offset * scale;
    left.push([x + normal[0] * (shift + half), y + normal[1] * (shift + half)]);
    right.push([x + normal[0] * (shift - half), y + normal[1] * (shift - half)]);
  }
  return [...left, ...right.reverse()];
}

/** Path data for the same strip. */
export const ribbon = (...args) => polygon(outline(...args));
