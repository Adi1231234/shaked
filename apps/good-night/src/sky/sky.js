// Lights the sky: two painted star fields (far and fine, near and brighter),
// the twinkling stars on top of the near field, and a repaint when the
// screen changes size or turns.

import { paintStars } from './star-canvas.js';
import { scatterTwinklers } from './twinklers.js';

const FIELDS = [
  { selector: '.stars--far', seed: 7, areaPerStar: 1400, radius: 0.9 },
  { selector: '.stars--near', seed: 21, areaPerStar: 7000, radius: 1.5 },
];

export function lightSky(root) {
  const fields = FIELDS.map((f) => ({ ...f, canvas: root.querySelector(f.selector) }));
  const paint = () => fields.forEach((f) => paintStars(f.canvas, f));
  paint();

  let pending = 0;
  addEventListener('resize', () => {
    cancelAnimationFrame(pending);
    pending = requestAnimationFrame(paint);
  });

  scatterTwinklers(root.querySelector('.stars-near'), { count: 46, seed: 99 });
}
