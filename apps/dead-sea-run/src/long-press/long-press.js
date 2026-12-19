// Hold a finger on Shaked or Zohar for about half a second and she flips.
// A short tap is the cheer, as before: the tap that ends a hold is dropped
// (lib/hold.js). No hint anywhere on the page.

import './long-press.css';
import { onHold } from '../lib/hold.js';
import { flip } from './flip.js';

export function enableLongPress(runners) {
  runners.team.forEach((member) => onHold(member.parts.root, () => flip(member)));
}
