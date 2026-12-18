// Training days and streaks, by the calendar in Israel. A day is the string
// 'YYYY-MM-DD' of the Israeli date, so a run at 23:30 and one at 00:30 are two
// days, whatever the phone's own time zone is.

import { DAY } from '../lib/time.js';

const parts = new Intl.DateTimeFormat('en', {
  timeZone: 'Asia/Jerusalem',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

/** The date in Israel at time t, as 'YYYY-MM-DD'. */
export function israelDay(t) {
  const get = (type) => parts.formatToParts(t).find((p) => p.type === type).value;
  return `${get('year')}-${get('month')}-${get('day')}`;
}

export const isDay = (value) => typeof value === 'string' && /^\d{4}-\d\d-\d\d$/.test(value);

/** Days since 1970 for a 'YYYY-MM-DD', so neighbouring days differ by exactly 1. */
const dayNumber = (day) => Date.parse(`${day}T00:00:00Z`) / DAY;

/**
 * How many days in a row she trained, ending today. If today is not marked
 * yet the streak is still alive, so it counts back from yesterday instead.
 */
export function streak(days, today) {
  const marked = new Set(days.map(dayNumber));
  let last = dayNumber(today);
  if (!marked.has(last)) last -= 1;
  let n = 0;
  while (marked.has(last - n)) n++;
  return n;
}
