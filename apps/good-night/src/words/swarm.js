// The stars that write her name. Between lines each one is an ordinary faint
// star somewhere in the sky. When a line is called they fly in, in reading
// order (right to left, first line first), and hold the letters together at
// slightly different depths; then they drift off to new places in the sky,
// first written, first to leave.

import { lerp } from '../lib/math.js';
import { discPoint, gaussian, seeded } from '../lib/random.js';
import { WORD_COLORS } from '../sky/palette.js';
import { advance, createFlights, fly, place } from './flight.js';
import { createJostle, kick, stepJostle } from './jostle.js';

const SKY = { size: 1, bright: 0.32 };
const WORD = { size: 1.6, bright: 1 };
// The words are written on a gently curved sheet: its ends bend away from
// her, so a tilt swings them in depth. Per-star scatter stays tiny, or the
// strokes blur as soon as the view moves.
const BEND = 0.16;
const SCATTER = 0.02;
const ARRIVE = { spread: 1.2, dur: 1.7, calm: 1.2 };
const LEAVE = { spread: 0.9, dur: 2.6, calm: 1.2 };
const STILL = [0, 0, 0];

export function createSwarm(count, view, { calm }) {
  const rand = seeded(5);
  const f = createFlights(count);
  const j = createJostle(count);
  const size = new Float32Array(count);
  const phase = new Float32Array(count);
  const order = new Float32Array(count);
  const hue = new Uint8Array(count);
  const skyBright = calm ? 0 : SKY.bright; // calm: a star may jump only while unseen

  const toWorld = (px, py, z) => [
    ((px - view.width / 2) / view.scale) * z, ((py - view.height / 2) / view.scale) * z, z,
  ];
  const skyHome = () => {
    const [sx, sy] = discPoint(rand, 2.7);
    const z = 2.4 + rand() * 6;
    return [sx * z, sy * z, z];
  };

  for (let i = 0; i < count; i++) {
    place(f, i, skyHome());
    size[i] = rand() < 0.07 ? 1.7 : 0.75 + rand() * 0.5; // a few brighter anchor stars
    phase[i] = rand() * Math.PI * 2;
    hue[i] = Math.floor(rand() ** 1.8 * WORD_COLORS.length);
  }

  return {
    count,

    gather(points, lineOf, lines, now) {
      for (let i = 0; i < count; i++) {
        const tx = points[i * 2];
        const ty = points[i * 2 + 1];
        const across = (tx / view.width) * 2 - 1;
        const to = toWorld(tx, ty, 1 + BEND * (across * across - 0.35) + gaussian(rand) * SCATTER);
        order[i] = (lineOf(ty) + 1 - tx / view.width) / lines;
        if (calm) f.pos.set(to, i * 3);
        const delay = calm ? rand() * 0.3 : order[i] * ARRIVE.spread + rand() * 0.3;
        const bend = calm ? STILL : [gaussian(rand) * 0.45, gaussian(rand) * 0.45 - 0.2, 0];
        fly(f, i, now, delay, calm ? ARRIVE.calm : ARRIVE.dur + rand() * 0.6, to, 1, bend);
      }
    },

    scatter(now) {
      for (let i = 0; i < count; i++) {
        const home = skyHome();
        const delay = calm ? rand() * 0.3 : order[i] * LEAVE.spread + rand() * 0.4;
        const bend = calm ? STILL : [-0.4 - rand() * 0.6, -0.3 - rand() * 0.5, rand()];
        const to = calm ? f.pos.slice(i * 3, i * 3 + 3) : home; // calm: fade where it stands
        fly(f, i, now, delay, calm ? LEAVE.calm : LEAVE.dur + rand() * 0.8, to, 0, bend);
      }
    },

    step(now, dt, hand) {
      advance(f, now);
      const kicks = hand.takeKicks();
      for (let i = 0; i < count; i++) {
        const z = f.pos[i * 3 + 2];
        const px = view.width / 2 + (f.pos[i * 3] / z) * view.scale;
        const py = view.height / 2 + (f.pos[i * 3 + 1] / z) * view.scale;
        for (const t of kicks) kick(j, i, px, py, t.x, t.y);
        stepJostle(j, i, px, py, dt, hand);
      }
    },

    write(batch, now) {
      batch.reset();
      for (let i = 0; i < count; i++) {
        const k = i * 3;
        const z = f.pos[k + 2];
        const g = f.glow[i];
        const sway = 0.003 * g * z; // letters breathe, barely
        const x = f.pos[k] + (j.off[i * 2] / view.scale) * z + Math.sin(now * 0.8 + phase[i]) * sway;
        const y = f.pos[k + 1] + (j.off[i * 2 + 1] / view.scale) * z + Math.cos(now * 0.7 + phase[i]) * sway;
        const [r, gr, b] = WORD_COLORS[hue[i]];
        const s = lerp(SKY.size, size[i] * WORD.size, g);
        batch.push(x, y, z, s, lerp(skyBright, WORD.bright, g), phase[i], 1.4, r, gr, b, 0.6 + phase[i] / 4);
      }
      batch.upload();
    },
  };
}
