// The first seconds. The sky starts black, the stars come out one by one
// (bright ones first), the nebula rises behind them, and a moment later the
// stars start gathering into the first line. Same on every phone: nothing
// waits for a tap.

import { smoothstep } from '../lib/math.js';

const WORDS_AFTER_S = 0.7;

/** reveal: seconds since the opening; floor: no dimmed preview; haze: the nebula's rise. */
export const openingLight = (clock) => ({ reveal: clock, floor: 0, haze: smoothstep(0.2, 4.5, clock) });

export const wordsDue = (clock) => clock >= WORDS_AFTER_S;
