// Geometry helpers for drawing soft desert shapes.

import { el } from '../lib/svg.js';
import { paint } from './tint.js';

/** A filled path whose colour follows the light. */
export const shape = (d, color, extra = {}) => paint(el('path', { d, ...extra }), color);

/** A smooth curve through points (Catmull-Rom turned into cubic Beziers). */
export function smooth(points) {
  let d = `M${points[0][0]},${points[0][1]}`;
  for (let i = 0; i < points.length - 1; i++) {
    const [p0, p1, p2, p3] = [points[i - 1] ?? points[i], points[i], points[i + 1], points[i + 2] ?? points[i + 1]];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${c1},${c2},${p2}`;
  }
  return d;
}

/** A ridge line closed down to `bottom`, ready to fill. */
export function ridge(points, bottom) {
  const first = points[0];
  const last = points[points.length - 1];
  return `${smooth(points)}L${last[0]},${bottom}L${first[0]},${bottom}Z`;
}
