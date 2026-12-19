// Five quick taps on the page headline and Chen peeks in for a few seconds,
// on any day of the road. On race day she is already at the finish: nothing
// more happens. No hint anywhere on the page.

import { onRapidTaps } from '../lib/rapid-taps.js';
import { peek } from './peek.js';

const TAPS = 5;
const WITHIN_MS = 2000;

/** `phase()` tells the phase on show (journey/state.js). */
export function enableChenPeek(phase) {
  const headlines = document.querySelectorAll('.hud__kicker, .hud__title');
  headlines.forEach((node) =>
    onRapidTaps(node, TAPS, WITHIN_MS, () => {
      if (phase() === 'journey') peek();
    }),
  );
}
