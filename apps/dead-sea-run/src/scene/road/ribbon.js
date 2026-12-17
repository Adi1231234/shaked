// A strip that follows the road and narrows with distance - the asphalt, its
// centre dashes and the golden trail behind them are all ribbons.

import { polygon } from '../../lib/svg.js';

/** Path data for the road between fractions f0 and f1, `width` units wide up close. */
export function ribbon(road, f0, f1, width, offset = 0) {
  const steps = Math.max(2, Math.ceil((f1 - f0) * 90));
  const left = [];
  const right = [];
  for (let i = 0; i <= steps; i++) {
    const { x, y, normal, scale } = road.at(f0 + ((f1 - f0) * i) / steps);
    const half = (width / 2) * scale;
    const shift = offset * scale;
    left.push([x + normal[0] * (shift + half), y + normal[1] * (shift + half)]);
    right.push([x + normal[0] * (shift - half), y + normal[1] * (shift - half)]);
  }
  return polygon([...left, ...right.reverse()]);
}
