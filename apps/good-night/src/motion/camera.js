// Eases the eye toward wherever the input points (tilt, mouse or drift) and
// turns it into the window offset the shaders use. Exponential, frame-rate
// independent: no jumps, and 30fps feels like 120.

import { easeStep } from '../lib/math.js';

const SMOOTH_MS = 260; // how long the sky takes to catch up with her hand
const REACH = 0.34; // world units at full tilt: the farthest stars slide ~1/3 of the short side

export function createCamera(sample) {
  const pos = { x: 0, y: 0 };
  return (dt) => {
    const target = sample(performance.now());
    const k = easeStep(dt * 1000, SMOOTH_MS);
    pos.x += (target.x - pos.x) * k;
    pos.y += (target.y - pos.y) * k;
    return [pos.x * REACH, pos.y * REACH];
  };
}
