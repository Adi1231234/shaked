// The words over the sky: the countdown while they are on the road, and the
// race-day headline once the day comes. And the progress pill at the bottom.

import { config } from '../config.js';
import { split, pad } from '../countdown/split.js';
import { totalDays } from '../journey/state.js';
import { PHASE_TEXT, lineFor } from '../messages/today.js';

const $ = (id) => document.getElementById(id);
const parts = [...document.querySelectorAll('[data-part]')];
const dateLabel = config.race.date.split('-').reverse().map(Number).join('.');

const daysLabel = (n) => (n === 1 ? 'יום' : 'ימים');

export function renderHud(journey) {
  const special = PHASE_TEXT[journey.phase];
  $('title').hidden = !special;
  $('title').textContent = special?.title ?? '';
  $('count').hidden = journey.phase === 'running' || journey.phase === 'done';
  $('line').textContent = special?.line ?? lineFor(journey);
  if (journey.phase === 'done') $('line').append(document.createElement('br'), `באהבה, ${config.from}`);
  document.documentElement.dataset.phase = journey.phase;

  const km = (journey.progress * config.race.distanceKm).toFixed(1);
  $('status').textContent =
    journey.phase === 'journey'
      ? `יום ${journey.day} מתוך ${totalDays} · ${km} מתוך ${config.race.distanceKm} ק״מ`
      : `${config.race.distance} · ${config.race.distanceKm} ק״מ · עין בוקק`;
  $('bar').style.transform = `scaleX(${journey.progress})`;
}

/** The ticking part, called every second. */
export function renderClock(journey) {
  const left = split(journey.toGun);
  const onRaceDay = journey.phase === 'raceday';
  $('days').textContent = onRaceDay ? '' : left.days;
  $('days-label').textContent = onRaceDay ? '' : daysLabel(left.days);
  $('when').textContent = onRaceDay
    ? `לזינוק · ${config.race.time}`
    : `עד הזינוק · ${dateLabel} · ${config.race.time}`;
  for (const node of parts) node.textContent = pad(left[node.dataset.part]);
}
