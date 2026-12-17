// The milky way: one long soft band across the sky. The star field crowds
// into it and the nebula glows along it, both from this one definition, so
// the dust of faint stars and the glow always line up.
// Units are "glass units": 1 = half the short side of the screen.

import { gaussian } from '../lib/random.js';

const ANGLE = -1.08; // from lower left to upper right, a little off the diagonal
const OFFSET = 0.35; // passes just off the centre, so it does not cut the words
const HALF_LENGTH = 3.2;
const WIDTH = 0.42;

const cos = Math.cos(ANGLE);
const sin = Math.sin(ANGLE);

/** A point in the band. Denser along its spine, swelling toward the middle. */
export function bandPoint(rand) {
  const along = (rand() * 2 - 1) * HALF_LENGTH;
  const swell = 0.65 + 0.35 * Math.cos((along / HALF_LENGTH) * 1.4);
  const across = gaussian(rand) * WIDTH * swell + OFFSET;
  return [along * cos - across * sin, along * sin + across * cos];
}

/** A point on the band's spine, `t` from -1 to 1 along it. */
export function bandSpine(t, across = 0) {
  const along = t * HALF_LENGTH;
  const a = across + OFFSET;
  return [along * cos - a * sin, along * sin + a * cos];
}

/** How far (glass units) a point lies across the band from its spine. */
export function bandAcross(x, y) {
  return -x * sin + y * cos - OFFSET;
}

export const BAND_WIDTH = WIDTH;
