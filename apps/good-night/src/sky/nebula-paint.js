// Paints the nebula masks once, on a small offscreen canvas: rose gas in red,
// teal gas in green, the milky way's glow in blue. Soft blobs lay out where
// the light is; nebula-grain.js then breaks them into wisps and cuts the dark
// dust lanes. Seeded, so it is the same sky on every visit.

import { gaussian, seeded } from '../lib/random.js';
import { bandPoint, bandSpine } from './band.js';
import { grain } from './nebula-grain.js';

export const NEBULA_SIZE = 256;
export const NEBULA_SPAN = 2.7; // glass units from the centre to the sheet's edge

const toPx = (s) => (s / NEBULA_SPAN / 2 + 0.5) * NEBULA_SIZE;
const unitsToPx = (u) => (u / NEBULA_SPAN / 2) * NEBULA_SIZE;

function blob(ctx, [x, y], radius, rgb, alpha) {
  const px = toPx(x);
  const py = toPx(y);
  const r = unitsToPx(radius);
  const g = ctx.createRadialGradient(px, py, 0, px, py, r);
  g.addColorStop(0, `rgba(${rgb},${alpha})`);
  g.addColorStop(1, `rgba(${rgb},0)`);
  ctx.fillStyle = g;
  ctx.fillRect(px - r, py - r, r * 2, r * 2);
}

/** A cloud of gas: many overlapping blobs scattered around one spot. */
function cloud(ctx, rand, [cx, cy], spread, count, rgb) {
  for (let i = 0; i < count; i++) {
    const at = [cx + gaussian(rand) * spread, cy + gaussian(rand) * spread];
    blob(ctx, at, 0.25 + rand() * 0.5, rgb, 0.06 + rand() * 0.1);
  }
}

/** The masks as ImageData, ready for the GPU. */
export function paintNebula() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = NEBULA_SIZE;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const rand = seeded(11);
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, NEBULA_SIZE, NEBULA_SIZE);

  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 160; i++) blob(ctx, bandPoint(rand), 0.3 + rand() * 0.5, '0,0,255', 0.07 + rand() * 0.07);
  cloud(ctx, rand, bandSpine(-0.3, 0.2), 0.35, 26, '255,0,0');
  cloud(ctx, rand, bandSpine(0.35, -0.25), 0.3, 18, '255,0,0');
  cloud(ctx, rand, bandSpine(0.05, 0.75), 0.4, 22, '0,255,0');
  cloud(ctx, rand, bandSpine(-0.6, -0.7), 0.35, 18, '0,255,0');

  const image = ctx.getImageData(0, 0, NEBULA_SIZE, NEBULA_SIZE);
  grain(image, (px) => (px / NEBULA_SIZE * 2 - 1) * NEBULA_SPAN);
  return image;
}
