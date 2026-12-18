// What Shaked and Zohar call out when tapped. Each line is said by one of
// them, about the two of them or to her friend by name, so it changes with
// the phase: on the road, on race day until the finish, and after it.

import { config } from '../config.js';
import { byPhase } from '../journey/by-phase.js';

const { distance, distanceKm } = config.race;

const LINES = {
  journey: (friend) => ['יאללה!', 'אנחנו על זה!', 'עוד קצת!', 'איזה כיף!', 'ים המלח, אנחנו באות!', `קדימה ${friend}!`],
  raceDay: (friend) => ['זה היום!', `${distance}, אנחנו באות!`, `יאללה ${friend}, רצות!`, 'נושמות ורצות!'],
  finished: (friend) => [
    'עשינו את זה!',
    'הגענו!!!',
    'תראי איזו מדליה!',
    `${friend}, אנחנו אלופות!`,
    `${distanceKm} ק"מ! וואו!`,
  ],
};

/** Everything she may call out to `friend` in `phase` (journey/state.js). */
export const shoutsFor = (phase, friend) => byPhase(phase, LINES)(friend);
