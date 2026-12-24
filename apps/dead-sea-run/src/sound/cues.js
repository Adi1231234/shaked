// Every tap's answer in one place: the buzz (in ms, for navigator.vibrate)
// and the sound, built from notes and noise.

import { noise, tone } from './audio.js';

const ARPEGGIO = [523.25, 659.25, 783.99, 1046.5]; // C E G C

export const CUES = {
  /** A runner jumps. */
  boing: {
    buzz: 15,
    play() {
      tone({ type: 'triangle', from: 170, to: 620, ms: 130, gain: 0.22 });
      tone({ type: 'triangle', from: 620, to: 240, at: 0.11, ms: 260, gain: 0.18 });
    },
  },
  /** A hand in the water, a few drops falling back. */
  splash: {
    buzz: [20, 40, 20],
    play() {
      noise({ from: 2600, to: 450, ms: 520, gain: 0.35, q: 0.8 });
      [[1500, 0.09], [1150, 0.2], [1800, 0.31]].forEach(([hz, at]) => tone({ from: hz, to: hz / 2, at, ms: 70, gain: 0.08 }));
    },
  },
  /** A card opens, or the sound comes back on. */
  pop: {
    buzz: 10,
    play() {
      tone({ from: 330, to: 950, ms: 90, gain: 0.25 });
    },
  },
  /** A training day marked: up the chord and a sparkle on top. */
  jingle: {
    buzz: [30, 60, 30, 60, 60],
    play() {
      ARPEGGIO.forEach((hz, i) => tone({ type: 'triangle', from: hz, at: i * 0.11, ms: i === 3 ? 520 : 220, gain: 0.18 }));
      tone({ from: 2093, at: 0.44, ms: 320, gain: 0.05 });
    },
  },
  /** The sky turns: a soft rush of air. */
  swish: {
    buzz: 12,
    play() {
      noise({ from: 300, to: 2400, ms: 750, gain: 0.12, q: 1.4 });
    },
  },
  /** A runner flips head over heels: a rush up and a bright ding at the top. */
  flip: {
    buzz: [10, 40, 25],
    play() {
      noise({ from: 400, to: 2800, ms: 380, gain: 0.1, q: 1.2 });
      tone({ type: 'triangle', from: 1318, at: 0.42, ms: 240, gain: 0.12 });
    },
  },
  /** A shake: a quick whoosh up and a rising blip. */
  sprint: {
    buzz: [15, 30, 15, 30, 30],
    play() {
      noise({ from: 700, to: 3200, ms: 300, gain: 0.1, q: 1.2 });
      tone({ type: 'triangle', from: 440, to: 880, ms: 180, gain: 0.1 });
    },
  },
};
