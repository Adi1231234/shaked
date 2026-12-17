// Turns the soft painted blobs into gas: every channel is multiplied by its
// own fractal noise (so the light breaks into knots and wisps), and dark dust
// lanes, also from noise, are cut along the milky way's spine.

import { fbm } from '../lib/noise.js';
import { smoothstep } from '../lib/math.js';
import { BAND_WIDTH, bandAcross } from './band.js';

const SCALE = 1.6; // noise cells per glass unit

export function grain(image, toUnits) {
  const { data, width, height } = image;
  for (let py = 0; py < height; py++) {
    const y = toUnits(py);
    for (let px = 0; px < width; px++) {
      const x = toUnits(px);
      const i = (py * width + px) * 4;
      const n = fbm(x * SCALE, y * SCALE, 1);
      const warp = fbm(x * SCALE + n * 2, y * SCALE - n * 2, 9); // folded: wispier
      const dust = fbm(x * SCALE * 2.2, y * SCALE * 2.2, 5);
      const nearSpine = 1 - smoothstep(0, BAND_WIDTH * 0.9, Math.abs(bandAcross(x, y)));
      const lane = 1 - smoothstep(0.45, 0.68, dust) * nearSpine * 0.85;
      data[i] *= smoothstep(0.3, 0.8, warp) * 1.6 * lane;
      data[i + 1] *= smoothstep(0.25, 0.8, n) * 1.5 * lane;
      data[i + 2] *= (0.35 + 0.9 * n) * lane;
    }
  }
}
