// The victory dance: both of them jump twice with their arms up, turning a
// full circle on the way.

import { tween } from '../lib/motion.js';
import { pose } from '../runners/gait.js';
import { arc, lift } from '../runners/moves.js';
import { perform } from '../runners/stage.js';

const DANCE_MS = 1400;
const ARMS_UP = 150; // degrees from hanging down

function frame(parts, t) {
  lift(parts, arc((t * 2) % 1, 26), `scale(${Math.cos(2 * Math.PI * t).toFixed(3)} 1)`);
  const up = ARMS_UP * Math.min(1, arc(t, 3));
  parts.arms[0].setAttribute('transform', `rotate(${up.toFixed(1)} -12 -67)`);
  parts.arms[1].setAttribute('transform', `rotate(${(-up).toFixed(1)} 12 -67)`);
}

/** Dances if both are free; a dance asked for mid-act is let go. */
export const dance = (runners) =>
  perform(runners.team, async () => {
    runners.settle(false);
    await tween(DANCE_MS, (t) => runners.team.forEach(({ parts }) => frame(parts, t)));
    runners.team.forEach(({ parts }) => {
      lift(parts, 0);
      pose(parts, 0, 0);
    });
    runners.settle(true);
  });
