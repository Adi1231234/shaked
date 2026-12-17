// Where the two of them are on the road at a given moment.
//
// The road runs from the journey's first day to race day: the fraction of time
// gone is the fraction of road behind them, so they reach the finish the
// morning of the race.

import { config } from '../config.js';
import { clamp } from '../lib/math.js';
import { DAY, at } from '../lib/time.js';

const start = at(config.journeyStart);
const raceDay = at(config.race.date);
const gun = at(config.race.date, config.race.time);
const finishBy = at(config.race.date, config.race.finishBy);

export const totalDays = Math.round((raceDay - start) / DAY);

const progressAt = (t) => clamp((t - start) / (raceDay - start));

/** journey -> raceday (before the gun) -> running -> done */
function phaseAt(t) {
  if (t < raceDay) return 'journey';
  if (t < gun) return 'raceday';
  if (t < finishBy) return 'running';
  return 'done';
}

export function journeyAt(t) {
  return {
    phase: phaseAt(t),
    progress: progressAt(t),
    yesterday: progressAt(t - DAY),
    day: clamp(Math.floor((t - start) / DAY) + 1, 1, totalDays),
    daysLeft: Math.max(0, Math.ceil((raceDay - t) / DAY)),
    toGun: Math.max(0, gun - t),
  };
}
