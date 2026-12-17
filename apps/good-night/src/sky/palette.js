// Star colours by temperature, from the blackbody colours real stars show:
// hot blue-white, white, sun-yellow, orange. Most faint stars run warm, the
// bright ones lean cool, as in a long-exposure photograph.

const TEMPERATURES = [
  [0.72, 0.82, 1.0], // blue-white
  [0.9, 0.93, 1.0], // white
  [1.0, 0.95, 0.86], // yellow-white
  [1.0, 0.82, 0.62], // orange
];

export function starColor(rand, brightness) {
  const coolBias = brightness * 0.6;
  const pick = Math.min(3, Math.floor(Math.max(0, rand() - coolBias + 0.25) * 4));
  return TEMPERATURES[pick];
}

/** The stars that write her name: warm candlelight, with a few cooler sparks. */
export const WORD_COLORS = [
  [1.0, 0.93, 0.8],
  [1.0, 0.86, 0.66],
  [1.0, 0.97, 0.92],
  [0.86, 0.9, 1.0],
];
