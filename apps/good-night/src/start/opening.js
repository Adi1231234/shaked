// The first seconds. The sky starts black. Once she is in (at once, or after
// her tap on an iPhone) the stars come out one by one, bright ones first, the
// nebula rises behind them, and a moment later the stars start gathering into
// the first line. While an iPhone waits for the tap, the sky shows only
// dimly around the waiting star.

import { smoothstep } from '../lib/math.js';

const WORDS_AFTER_S = 0.7;
const WAITING_GLIMMER = 0.12;

export function createOpening({ waiting }) {
  let begunAt = waiting ? null : 0;

  return {
    begin(clock) {
      if (begunAt == null) begunAt = clock;
    },
    wordsDue(clock) {
      return begunAt != null && clock >= begunAt + WORDS_AFTER_S;
    },
    /** reveal: seconds since the opening; floor: the dim waiting sky, handing over. */
    light(clock) {
      const since = begunAt == null ? 0 : clock - begunAt;
      const glimmer = waiting ? WAITING_GLIMMER * (1 - smoothstep(0, 4.5, since)) : 0;
      const haze = Math.max(waiting ? 0.25 : 0, smoothstep(0.2, 4.5, since));
      return { reveal: since, floor: glimmer, haze };
    },
  };
}
