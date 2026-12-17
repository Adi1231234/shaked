// The stars that breathe. Each is a tiny element whose glow is animated in
// CSS (opacity and scale only), so the twinkle runs on the compositor and
// costs the main thread nothing. Timing is randomised per star.

import { seeded } from '../lib/random.js';

export function scatterTwinklers(layer, { count, seed }) {
  const rng = seeded(seed);
  const stars = document.createDocumentFragment();

  for (let i = 0; i < count; i++) {
    const star = document.createElement('i');
    star.className = 'star';
    star.style.cssText = [
      `left: ${(rng() * 100).toFixed(2)}%`,
      `top: ${(rng() ** 1.4 * 80).toFixed(2)}%`,
      `--size: ${(4 + rng() ** 2 * 6).toFixed(1)}px`,
      `--dur: ${(2.4 + rng() * 4).toFixed(2)}s`,
      `--delay: ${(-rng() * 6).toFixed(2)}s`,
    ].join(';');
    stars.append(star);
  }
  layer.append(stars);
}
