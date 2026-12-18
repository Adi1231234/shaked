// Race morning: Chen holds their two medals up, one in each raised hand.
// Each medal hangs from her hand, so it is turned back against the raise of
// her arm and swings a little as she waves. Once they have finished, the
// medals are round their necks and her hands are empty (chen.css).

import { el } from '../lib/svg.js';
import { handAt } from '../runners/figure.js';
import { heldMedal } from '../runners/medal.js';

/** How far her arms are up, in degrees from hanging down; chen.css waves them around it. */
export const ARMS_UP = 155;
const SHOULDER = 12;

export function holdMedals({ arms, bob }) {
  arms.forEach((arm, i) => {
    // raised, her arms are in front of her curls and the sides of her head
    bob.append(arm);
    const side = i === 0 ? -1 : 1;
    const [x, y] = handAt(side * SHOULDER);
    arm.classList.add('chen__arm');
    arm.style.setProperty('--side', side);
    arm.style.setProperty('--up', `${-side * ARMS_UP}deg`);
    // under her hand, so her fingers close round the ribbon
    arm.lastChild.before(el('g', { class: 'chen__medal', transform: `rotate(${side * ARMS_UP} ${x} ${y})` }, heldMedal(x, y)));
  });
}
