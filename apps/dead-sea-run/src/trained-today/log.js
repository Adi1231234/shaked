// The days she marked "רצתי היום", kept on this device only.

import { load, save } from '../lib/store.js';
import { isDay } from './streak.js';

// Bump the version if the stored shape ever changes, so old data is not misread.
const KEY = 'dead-sea-run/trained-days/v1';

/** Every marked day, oldest first. */
export function trainingDays() {
  const days = load(KEY, []);
  return Array.isArray(days) ? days.filter(isDay) : [];
}

/** Marks `day`. False if it was already marked. */
export function markDay(day) {
  const days = trainingDays();
  if (days.includes(day)) return false;
  save(KEY, [...days, day].sort());
  return true;
}
