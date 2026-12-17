// The words on the screen for a given moment of the journey.

import { config } from '../config.js';
import { daily, lastDays } from './lines.js';

const [first, second] = config.runners.map((r) => r.name);

export const PHASE_TEXT = {
  raceday: {
    title: 'היום זה קורה!',
    line: 'תיהנו מכל מטר. אתן הכי טובות.',
  },
  running: {
    title: 'רצות עכשיו!',
    line: `קדימה ${first}, קדימה ${second}! ים המלח שלכן.`,
  },
  done: {
    title: 'הגעתן!',
    line: `רצתן את ים המלח. גאה בכן עד השמיים.`,
  },
};

/** The line of the day while they are still on the road. */
export function lineFor(journey) {
  return lastDays[journey.daysLeft] ?? daily[(journey.day - 1) % daily.length];
}
