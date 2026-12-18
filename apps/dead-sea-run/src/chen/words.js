// What Chen calls out to the two of them when she is tapped, one line after
// another: cheering them on until they finish, celebrating once they have.
// She is only there from race day on, so she has no words for the road.

import { byPhase } from '../journey/by-phase.js';

const LINES = {
  raceDay: ['קדימה בנות!', 'אני רואה אתכן!', 'המדליות מחכות לכן!', 'עוד קצת, אלופות!'],
  finished: ['הגעתן!!!', 'אלופות שלי!', 'איזו גאווה!', 'מדליסטיות!'],
};

let said = 0;

export function nextShout(phase) {
  const lines = byPhase(phase, LINES);
  return lines[said++ % lines.length];
}
