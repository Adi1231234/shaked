// Seven training days in a row and both of them wear a crown, which stays as
// long as the streak does. The first time the streak is seen at seven there is
// a one-time sparkle.

import './crown.css';
import { wait } from '../lib/motion.js';
import { load, save } from '../lib/store.js';
import { now } from '../lib/time.js';
import { trainingDays } from '../trained-today/log.js';
import { israelDay, streak } from '../trained-today/streak.js';
import { wearCrown } from './crown.js';

export const CROWN_STREAK = 7;
const SPARKLED = 'dead-sea-run/crown-sparkled/v1';
const GOLD = ['#ffd166', '#fff3b0', '#ffffff'];

/** Crowns both of them; returns `update(delay)`, to call whenever the streak may have changed. */
export function enableCrown(runners, burst) {
  runners.team.forEach(({ parts }) => wearCrown(parts));

  const sparkle = () =>
    runners.team.forEach(({ parts }) => {
      const head = parts.head.getBoundingClientRect();
      burst(head.left + head.width / 2, head.top, 0.3, GOLD);
    });

  return async function update(delay = 0) {
    const crowned = streak(trainingDays(), israelDay(now())) >= CROWN_STREAK;
    document.documentElement.classList.toggle('is-crowned', crowned);
    if (!crowned || load(SPARKLED, false)) return;
    save(SPARKLED, true);
    await wait(delay);
    sparkle();
  };
}
