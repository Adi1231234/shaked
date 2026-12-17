// Decides what moves the scene right now: a live gyroscope wins, then the
// mouse, and otherwise the slow automatic drift. A gyroscope that goes quiet
// (permission refused, sensor asleep) hands over on its own.

import { drift } from './drift.js';

const TILT_FRESH_MS = 1000;

export function createSources() {
  let tilt = null;
  let pointer = null;

  return {
    tilt: (x, y) => { tilt = { x, y, at: performance.now() }; },
    pointer: (x, y) => { pointer = { x, y }; },
    sample(now) {
      if (tilt && now - tilt.at < TILT_FRESH_MS) return tilt;
      return pointer ?? drift(now);
    },
  };
}
