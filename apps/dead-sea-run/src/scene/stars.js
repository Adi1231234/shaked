// A fixed field of stars in three groups that twinkle out of step.

import { seeded } from '../lib/math.js';
import { el } from '../lib/svg.js';

export function stars() {
  const random = seeded(18122026);
  const groups = [0, 1, 2].map((i) => el('g', { class: `stars stars--${i}` }));
  for (let i = 0; i < 110; i++) {
    const r = random() < 0.12 ? 1.9 : 0.6 + random() * 0.9;
    const star = el('circle', {
      cx: (random() * 1200).toFixed(1),
      cy: (random() * 420).toFixed(1),
      r: r.toFixed(2),
      fill: random() < 0.2 ? '#ffe9c4' : '#ffffff',
    });
    groups[i % 3].append(star);
  }
  return el('g', { class: 'starfield' }, groups);
}
