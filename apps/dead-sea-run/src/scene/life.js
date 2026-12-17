// Small signs of life in the sky: birds crossing by day, a shooting star now
// and then at night. Both are pure CSS loops, shown or hidden by the hour.

import { el } from '../lib/svg.js';

const bird = (x, y, s) =>
  el('path', {
    d: 'M-8,0 Q-4,-5 0,0 Q4,-5 8,0',
    transform: `translate(${x} ${y}) scale(${s})`,
    fill: 'none',
    stroke: '#3b3550',
    'stroke-width': 1.6,
    'stroke-linecap': 'round',
    class: 'bird',
  });

export function buildLife() {
  const flock = el('g', { class: 'flock' }, [bird(0, 0, 1), bird(18, 8, 0.8), bird(-14, 12, 0.7)]);
  const star = el('path', { d: 'M0,0 L-70,-26', class: 'shooting-star', stroke: '#ffffff', 'stroke-width': 2, 'stroke-linecap': 'round' });
  return el('g', { class: 'life' }, [
    el('g', { transform: 'translate(700 330)' }, [flock]),
    el('g', { transform: 'translate(760 150)' }, [star]),
  ]);
}
