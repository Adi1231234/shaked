// Milliseconds -> the four numbers on the countdown.

import { DAY, HOUR, SECOND } from '../lib/time.js';

export function split(ms) {
  return {
    days: Math.floor(ms / DAY),
    hours: Math.floor((ms % DAY) / HOUR),
    minutes: Math.floor((ms % HOUR) / 60_000),
    seconds: Math.floor((ms % 60_000) / SECOND),
  };
}

export const pad = (n) => String(n).padStart(2, '0');
