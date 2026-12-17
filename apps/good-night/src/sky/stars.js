// The fixed sky: thousands of stars at many depths, filled once. Most are
// faint, a few are bright (brightness falls off steeply, as it does in the
// real sky); almost half crowd into the milky way as fine star dust.

import { discPoint, seeded } from '../lib/random.js';
import { bandPoint } from './band.js';
import { starColor } from './palette.js';

const FIELD_RADIUS = 2.9; // glass units: covers any phone diagonal plus the tilt
const NEAR = 1.6;
const DEPTH_RANGE = 9; // stars sit from 1.6 to 14.4 away, spread evenly in log depth

export function fillSky(batch, count) {
  const rand = seeded(7);
  for (let i = 0; i < count; i++) {
    const dust = rand() < 0.55;
    const [sx, sy] = dust ? bandPoint(rand) : discPoint(rand, FIELD_RADIUS);
    const z = NEAR * DEPTH_RANGE ** rand();
    const mag = rand() ** (dust ? 12 : 7); // 0 faint .. 1 brightest
    const size = (dust ? 0.5 : 0.65) + mag * 3.8;
    const bright = (dust ? 0.14 : 0.2) + mag * 0.8;
    const [r, g, b] = starColor(rand, mag);
    const appear = (1 - mag) ** 2 * 1.5 + rand() * 0.6; // bright stars come out first
    batch.push(sx * z, sy * z, z, size, bright, rand() * 6.283, 0.4 + rand() * 2.2, r, g, b, appear);
  }
  batch.upload();
}
