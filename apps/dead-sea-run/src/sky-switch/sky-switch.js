// Tap the sun, the moon or the open sky: a quick sunset into the night (or a
// sunrise into the morning), a few seconds to enjoy it, then the sky eases
// back to the real hour. Only the picture moves: the clock and the countdown
// never do.

import './sky-switch.css';
import { easeInOut } from '../lib/math.js';
import { tween, wait } from '../lib/motion.js';
import { paletteAt } from '../scene/palette.js';
import { feedback } from '../sound/feedback.js';

// Where the show goes: a night with the moon up, or a bright morning.
const NIGHT_AT = 21;
const MORNING_AT = 9;
const TURN_MS = 1800;
const STAY_MS = 5000;

/** How many hours ahead the other half of the day is from `hour`. */
function hoursToOther(hour) {
  const target = paletteAt(hour).stars > 0.5 ? MORNING_AT : NIGHT_AT;
  return (target - hour + 24) % 24;
}

export function enableSkySwitch(scene) {
  let busy = false;
  scene.sky.addEventListener('click', async () => {
    if (busy) return;
    busy = true;
    feedback('swish');
    const ahead = hoursToOther(scene.hour());
    await tween(TURN_MS, (t) => scene.shiftSky(ahead * easeInOut(t)));
    await wait(STAY_MS);
    await tween(TURN_MS, (t) => scene.shiftSky(ahead * (1 - easeInOut(t))));
    busy = false;
  });
}
