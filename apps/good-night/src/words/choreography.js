// The rhythm of the lines: gather, hold, let go, a breath of empty sky, and
// the next name, forever. Stepped by the frame clock (not timers), so it
// pauses with the page and never drifts out of step with the stars.

import { samplePoints } from './sample.js';
import { inkPhrase } from './ink.js';
import { seeded } from '../lib/random.js';

const MOVING = { gather: 3.4, hold: 4.4, scatter: 2.6, rest: 0.6 };
const CALM = { gather: 1.6, hold: 5, scatter: 1.5, rest: 0.4 };
const NEXT = { gather: 'hold', hold: 'scatter', scatter: 'rest', rest: 'gather' };

export function createChoreography({ swarm, phrases, view, calm, onLine, onLayout }) {
  const beats = calm ? CALM : MOVING;
  let shapes = [];
  let line = -1;
  let phase = null;
  let until = Infinity;

  // Every phrase is set and sampled up front (and again after a resize), so
  // no frame ever stalls on reading pixels back from a canvas.
  const lay = () => {
    const rand = seeded(3);
    shapes = phrases.map((p) => {
      const { image, lineOf, lines, bottom } = inkPhrase(p, view);
      return { points: samplePoints(image, swarm.count, rand), lineOf, lines, bottom };
    });
    onLayout(Math.max(...shapes.map((s) => s.bottom))); // the lowest any line reaches
  };

  const enter = (name, clock) => {
    phase = name;
    until = clock + beats[name];
    if (name === 'gather') {
      line = (line + 1) % phrases.length;
      const { points, lineOf, lines } = shapes[line];
      swarm.gather(points, lineOf, lines, clock);
      onLine(phrases[line]);
    }
    if (name === 'scatter') swarm.scatter(clock);
  };

  return {
    lay,
    start(clock) {
      if (!shapes.length) lay();
      enter('gather', clock);
    },
    update(clock) {
      if (phase && clock >= until) enter(NEXT[phase], clock);
    },
    /** After a resize: re-set the words and send the stars to the new shape. */
    relayout(clock) {
      lay();
      if (phase !== 'gather' && phase !== 'hold') return;
      const { points, lineOf, lines } = shapes[line];
      swarm.gather(points, lineOf, lines, clock);
    },
  };
}
