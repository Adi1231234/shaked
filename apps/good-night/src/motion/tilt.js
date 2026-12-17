// Phone tilt -> a -1..1 offset on each screen axis.
// "Level" is however she happens to hold the phone when the page starts (in
// bed, on her back, sitting up), and it slowly follows a pose she keeps, so
// the scene always settles back to centre instead of sticking to one side.

import { clamp, easeStep, wrapDegrees } from '../lib/math.js';
import { onScreenTurn, toScreenAxes } from './screen-axes.js';

const FULL_TILT_DEG = 20; // this much tilt pushes a layer all the way
const RECENTER_MS = 6000; // a pose held about this long becomes the new level
const FLIP_DEG = 100; // a jump this big is the sensor flipping, not her hand

export function listenToTilt(onTilt) {
  let level = null;
  let last = null;
  onScreenTurn(() => { level = null; });

  addEventListener('deviceorientation', ({ beta, gamma, timeStamp }) => {
    if (beta == null || gamma == null) return; // desktops send one empty event
    const flipped = last && Math.abs(wrapDegrees(beta - last.beta)) > FLIP_DEG;
    if (!level || flipped) level = { beta, gamma };

    const k = last ? easeStep(Math.max(0, timeStamp - last.t), RECENTER_MS) : 0;
    level.beta += wrapDegrees(beta - level.beta) * k;
    level.gamma += (gamma - level.gamma) * k;
    last = { beta, t: timeStamp };

    const { x, y } = toScreenAxes(wrapDegrees(beta - level.beta), gamma - level.gamma);
    onTilt(clamp(x / FULL_TILT_DEG, -1, 1), clamp(y / FULL_TILT_DEG, -1, 1));
  });
}
