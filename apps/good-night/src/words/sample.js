// Picks `count` points spread evenly over the inked pixels of a phrase. A
// grid is sized so about `count` cells hold ink, one random inked pixel is
// kept per cell (so the stars never clump or leave holes), and each point is
// jittered inside its pixel. Returns [x0, y0, x1, y1, ...] in CSS px.

import { shuffle } from '../lib/random.js';

const ALPHA_INK = 128;

function inkedPixels({ data, width }) {
  const ink = [];
  for (let i = 3, p = 0; i < data.length; i += 4, p++) if (data[i] > ALPHA_INK) ink.push(p);
  return { ink, width };
}

function onePerCell({ ink, width }, cell, rand) {
  const cols = Math.ceil(width / cell);
  const chosen = new Map();
  const seen = new Map();
  for (const p of ink) {
    const key = Math.floor(Math.floor(p / width) / cell) * cols + Math.floor((p % width) / cell);
    const n = (seen.get(key) ?? 0) + 1;
    seen.set(key, n);
    if (rand() * n < 1) chosen.set(key, p); // reservoir: every pixel equally likely
  }
  return [...chosen.values()];
}

export function samplePoints(image, count, rand) {
  const pixels = inkedPixels(image);
  const out = new Float32Array(count * 2);
  if (!pixels.ink.length) return out;

  let cell = Math.sqrt(pixels.ink.length / count);
  let picks = onePerCell(pixels, cell, rand);
  for (let tries = 0; tries < 3 && picks.length > count * 1.04; tries++) {
    cell *= Math.sqrt(picks.length / count);
    picks = onePerCell(pixels, cell, rand);
  }
  shuffle(picks, rand);
  while (picks.length < count) picks.push(pixels.ink[Math.floor(rand() * pixels.ink.length)]);

  for (let i = 0; i < count; i++) {
    out[i * 2] = (picks[i] % image.width) + rand();
    out[i * 2 + 1] = Math.floor(picks[i] / image.width) + rand();
  }
  return out;
}
