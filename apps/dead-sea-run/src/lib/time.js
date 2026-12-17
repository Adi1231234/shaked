// The clock the whole site reads, in Israel time.
//
// `?now=2027-02-05T08:00` pins the clock to that moment (it keeps ticking from
// there), so any day of the journey, or race morning, can be previewed.

import { config } from '../config.js';

export const SECOND = 1000;
export const HOUR = 3_600_000;
export const DAY = 86_400_000;

const [sign, hh, mm] = config.utcOffset.match(/([+-])(\d\d):(\d\d)/).slice(1);
const OFFSET = (sign === '-' ? -1 : 1) * (Number(hh) * HOUR + Number(mm) * 60_000);

/** An Israel wall-clock date (and optional HH:MM) as a timestamp. */
export const at = (date, time = '00:00') => Date.parse(`${date}T${time}:00${config.utcOffset}`);

function pinnedStart() {
  const raw = new URLSearchParams(location.search).get('now');
  if (!raw) return null;
  const hasZone = /([+-]\d\d:\d\d|Z)$/.test(raw);
  const parsed = Date.parse(hasZone ? raw : `${raw}${raw.length <= 10 ? 'T12:00' : ''}${config.utcOffset}`);
  return Number.isNaN(parsed) ? null : parsed;
}

const pinned = pinnedStart();
const loadedAt = performance.now();

export const now = () => (pinned === null ? Date.now() : pinned + performance.now() - loadedAt);

/** Hour of the day in Israel, 0..24 with fractions. */
export const hourOfDay = (t) => ((((t + OFFSET) % DAY) + DAY) % DAY) / HOUR;

const dayAndMonth = new Intl.DateTimeFormat('he-IL', { day: 'numeric', month: 'long', timeZone: 'UTC' });

/** "1 בינואר" for a timestamp, in Israel: a date nobody can read as kilometres. */
export const dayMonth = (t) => dayAndMonth.format(new Date(t + OFFSET));
