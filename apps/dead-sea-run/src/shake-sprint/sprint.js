// The move for a shake: both of them sprint on the spot, legs and arms going
// twice as fast and wider than the morning run, with speed lines and dust.
// They never leave their places, so they stay on the asphalt and their tags
// and bodies stay where lanes.js put them.

import { reducedMotion, tween } from '../lib/motion.js';
import { pose, strideAt } from '../runners/gait.js';
import { perform } from '../runners/stage.js';
import { feedback } from '../sound/feedback.js';
import { buzz } from '../sound/haptics.js';

export const SPRINT_MS = 4000;
const FASTER = 2; // times the usual stride rate
const WIDER = 1.5; // times the usual swing, at full speed

/** Sprints if both are free; asked mid-act it is let go. With reduced motion: only a tiny buzz. */
export function sprint(runners) {
  if (reducedMotion()) {
    buzz(8);
    return false;
  }
  return perform(runners.team, async () => {
    feedback('sprint');
    runners.settle(false);
    runners.team.forEach(({ parts }) => parts.root.classList.add('is-sprinting'));
    await tween(SPRINT_MS, (t) => {
      const amount = WIDER * Math.min(1, t * 10, (1 - t) * 6);
      const stride = strideAt((t * SPRINT_MS * FASTER) / 1000);
      runners.team.forEach(({ parts }, i) => pose(parts, stride + i * 1.7, amount));
    });
    runners.team.forEach(({ parts }) => {
      pose(parts, 0, 0);
      parts.root.classList.remove('is-sprinting');
    });
    runners.settle(true);
  });
}
