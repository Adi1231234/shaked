// Shake the phone and both of them sprint for a few seconds. No hint anywhere
// on the page; on a browser with no motion sensor nothing happens.

import './shake-sprint.css';
import { whenMotionAllowed } from '../lib/motion-access.js';
import { onShake } from '../lib/shake.js';
import { sprint } from './sprint.js';
import { addTrail } from './trail.js';

export function enableShakeSprint(runners) {
  runners.team.forEach(({ parts }) => addTrail(parts));
  whenMotionAllowed(() => onShake(() => sprint(runners)));
}
