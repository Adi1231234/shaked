// Where each star of the words is, and where it is going. A flight is a soft
// curve (a quadratic Bezier through a pushed-aside midpoint) from wherever
// the star is right now to its new place, with its own start and length.
// Glow rides along: a star brightens as it arrives at a letter and dims
// early as it leaves one.

import { clamp, easeInOut, smoothstep } from '../lib/math.js';

export function createFlights(n) {
  const v3 = () => new Float32Array(n * 3);
  return {
    n,
    pos: v3(), from: v3(), via: v3(), to: v3(),
    start: new Float32Array(n),
    dur: new Float32Array(n).fill(1),
    glow: new Float32Array(n),
    glowFrom: new Float32Array(n),
    glowTo: new Float32Array(n),
  };
}

/**
 * Rests star i at p: a finished flight that starts, bends and ends there.
 * Setting only `pos` is not enough, because the next advance() recomputes pos
 * from the flight and would pull the star to wherever the flight points.
 */
export function place(f, i, p) {
  for (const v of [f.pos, f.from, f.via, f.to]) v.set(p, i * 3);
  f.glow[i] = f.glowFrom[i] = f.glowTo[i] = 0;
}

/** Sends star i from where it is to `to`, bowing out by `bend` on the way. */
export function fly(f, i, now, delay, dur, to, glow, bend) {
  const k = i * 3;
  for (let a = 0; a < 3; a++) {
    f.from[k + a] = f.pos[k + a];
    f.to[k + a] = to[a];
    f.via[k + a] = (f.pos[k + a] + to[a]) / 2 + bend[a];
  }
  f.glowFrom[i] = f.glow[i];
  f.glowTo[i] = glow;
  f.start[i] = now + delay;
  f.dur[i] = dur;
}

export function advance(f, now) {
  for (let i = 0; i < f.n; i++) {
    const t = clamp((now - f.start[i]) / f.dur[i], 0, 1);
    const e = easeInOut(t);
    const u = 1 - e;
    const k = i * 3;
    for (let a = 0; a < 3; a++) {
      f.pos[k + a] = u * u * f.from[k + a] + 2 * u * e * f.via[k + a] + e * e * f.to[k + a];
    }
    const rising = f.glowTo[i] > f.glowFrom[i];
    const g = rising ? smoothstep(0.35, 1, t) : smoothstep(0, 0.55, t);
    f.glow[i] = f.glowFrom[i] + (f.glowTo[i] - f.glowFrom[i]) * g;
  }
}
