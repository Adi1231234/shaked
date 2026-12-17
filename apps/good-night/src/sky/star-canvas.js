// Paints a still field of stars onto a canvas once. Stars thin out toward
// the horizon, and a few are tinted warm or cool so the sky is not flat white.
// The canvas is only repainted when its size changes, never per frame.

import { seeded } from '../lib/random.js';

const MAX_DPR = 2;

/** Mostly white, some candle-warm, a few cool blue. */
const tint = (roll) => (roll < 0.74 ? '255, 255, 255' : roll < 0.88 ? '255, 232, 196' : '206, 220, 255');

/**
 * @param {HTMLCanvasElement} canvas
 * @param {{ seed: number, areaPerStar: number, radius: number }} options
 *   areaPerStar is CSS px² per star, so a bigger screen gets more stars, not bigger gaps.
 */
export function paintStars(canvas, { seed, areaPerStar, radius }) {
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  const dpr = Math.min(devicePixelRatio || 1, MAX_DPR);
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);

  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  const rng = seeded(seed);
  const count = Math.round((w * h) / areaPerStar);

  for (let i = 0; i < count; i++) {
    const x = rng() * w;
    const depth = rng() ** 1.6; // more stars high up, fewer near the hills
    const y = depth * h;
    const r = radius * (0.35 + rng() ** 3 * 0.9);
    const alpha = (0.3 + rng() * 0.7) * (1 - depth * 0.55);
    ctx.fillStyle = `rgba(${tint(rng())}, ${alpha.toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
}
