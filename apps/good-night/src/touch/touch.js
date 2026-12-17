// Wires her finger to the sky: a tap sends a ring through the stars and
// launches a shooting star from under it, a drag parts the stars, a long
// press gathers them into a swirl. A light tick on phones that can.

import { buzz } from '../lib/haptic.js';
import { listenToGestures } from './gestures.js';

export function listenToTouch(target, { hand, shooting, view, clock }) {
  listenToGestures(target, {
    tap(x, y) {
      hand.tap(x, y, clock());
      const sx = (x - view.width / 2) / view.scale;
      const sy = (y - view.height / 2) / view.scale;
      shooting.launchFrom(sx, sy, clock());
      buzz(8);
    },
    drag: (x, y) => hand.follow(x, y, 'push'),
    press(x, y, first) {
      hand.follow(x, y, 'pull');
      if (first) buzz([6, 40, 6]);
    },
    lift: () => hand.lift(),
  });
}
