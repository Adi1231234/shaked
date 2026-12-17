// Poses a runner at a point in her stride. phase advances one full stride per
// 2*PI; `amount` fades the stride in and out (0 = standing, 1 = full run).

import { BRAID_PIVOT } from './hair.js';

const CADENCE = 15; // radians per second, about 2.4 strides a second

export function pose(parts, phase, amount) {
  const s = Math.sin(phase);
  const lift = (v) => (Math.max(0, v) * 9 * amount).toFixed(2);
  parts.legs[0].setAttribute('transform', `translate(0 ${-lift(s)})`);
  parts.legs[1].setAttribute('transform', `translate(0 ${-lift(-s)})`);
  const swing = 32 * s * amount;
  parts.arms[0].setAttribute('transform', `rotate(${(-swing).toFixed(1)} -12 -67)`);
  parts.arms[1].setAttribute('transform', `rotate(${(-swing).toFixed(1)} 12 -67)`);
  parts.bob.setAttribute('transform', `translate(0 ${(-Math.abs(s) * 3 * amount).toFixed(2)})`);
  parts.tail?.setAttribute('transform', `rotate(${(s * 10 * amount).toFixed(1)} ${BRAID_PIVOT})`);
}

export const strideAt = (seconds) => seconds * CADENCE;
