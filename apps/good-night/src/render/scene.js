// Draws one frame, back to front: the nebula, the sky, a wide soft glow
// behind the words (a cheap bloom), the words themselves, then the sparks
// (shooting stars and the waiting star). Additive light, so order only
// matters for which uniforms each pass needs.

import { createBatch } from '../gl/batch.js';
import { createProgram } from '../gl/program.js';
import { POINTS_FRAGMENT, POINTS_VERTEX } from '../gl/shaders/points.js';
import { createNebula } from '../sky/nebula.js';
import { fillSky } from '../sky/stars.js';

const SKY_STARS = 9000;
const SPARKS = 400;
const GLOW_SHARE = 0.3; // a third of the words' stars carry the bloom
const NIGHT = [0.012, 0.014, 0.03];
const STILL_HAND = [0, 0, 0, 1];
const NO_SHOCK = [0, 0, 0, 0];

export function createScene(gl, view, wordCount) {
  const points = createProgram(gl, POINTS_VERTEX, POINTS_FRAGMENT);
  const nebula = createNebula(gl);
  const sky = createBatch(gl, SKY_STARS);
  fillSky(sky, SKY_STARS);
  const words = createBatch(gl, wordCount, { live: true });
  const sparks = createBatch(gl, SPARKS, { live: true });

  const camera = (program, f, spin) => program
    .set('u_view', view.width, view.height).set('u_scale', view.scale)
    .set('u_cam', ...f.cam).set('u_spin', spin);

  const pass = (batch, f, o, n) => {
    camera(points, f, o.spin ?? 0)
      .set('u_twinkle', o.twinkle ?? 0).set('u_persp', o.persp ?? 0).set('u_size', o.size ?? 1)
      .set('u_gain', o.gain ?? 1).set('u_soft', o.soft ?? 0).set('u_floor', o.floor ?? f.floor)
      .set('u_touch', ...(o.touch ?? STILL_HAND)).set('u_shock', ...(o.shock ?? NO_SHOCK));
    batch.draw(points, n);
  };

  return {
    words,
    sparks,
    /** f: time, cam, spin, reveal, floor, haze, twinkle, touch, shock */
    draw(f) {
      gl.clearColor(...NIGHT, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
      camera(nebula.program.use(), f, f.spin);
      nebula.draw(f.time, f.haze);

      points.use().set('u_dpr', view.dpr * view.zoom).set('u_time', f.time).set('u_reveal', f.reveal);
      pass(sky, f, { spin: f.spin, twinkle: f.twinkle, touch: f.touch, shock: f.shock });
      pass(words, f, { persp: 0.5, size: 6, gain: 0.04, soft: 1 }, Math.floor(words.count * GLOW_SHARE));
      pass(words, f, { persp: 0.5, twinkle: f.twinkle * 0.4 });
      pass(sparks, f, { floor: 1 });
    },
  };
}
