// The one animation loop. Every frame it eases toward wherever the input
// points and slides each [data-depth] layer by its depth, toward the edge she
// lowers: far stars barely, the hills the most, and the words a little the
// other way so they float in front. Transforms only, so nothing re-lays out.

import { easeStep } from '../lib/math.js';

const SMOOTH_MS = 260; // how long the scene takes to catch up with her hand
const REACH_VMIN = 7; // a depth-1 layer moves at most 7vmin (layers.css bleeds 9vmin)

export function startParallax(elements, sample) {
  const layers = [...elements].map((el) => ({ el, depth: Number(el.dataset.depth) }));
  const pos = { x: 0, y: 0 };
  let reach = 0;
  let prev = performance.now();

  const measure = () => { reach = (Math.min(innerWidth, innerHeight) * REACH_VMIN) / 100; };
  measure();
  addEventListener('resize', measure);

  const frame = (now) => {
    const k = easeStep(Math.min(now - prev, 100), SMOOTH_MS);
    prev = now;
    const target = sample(now);
    pos.x += (target.x - pos.x) * k;
    pos.y += (target.y - pos.y) * k;

    for (const { el, depth } of layers) {
      const dx = (pos.x * depth * reach).toFixed(2);
      const dy = (pos.y * depth * reach).toFixed(2);
      el.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
    }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
