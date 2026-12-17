// Draws the painted nebula as one sheet far behind the stars, so it slides
// with the tilt like the farthest stars do and turns with the sky.

import { NEBULA_FRAGMENT, NEBULA_VERTEX } from '../gl/shaders/nebula.js';
import { createProgram } from '../gl/program.js';
import { NEBULA_SPAN, paintNebula } from './nebula-paint.js';

const DEPTH = 16;
const ROSE = [0.5, 0.14, 0.19];
const TEAL = [0.07, 0.28, 0.34];
const MILK = [0.3, 0.27, 0.3];

export function createNebula(gl) {
  const program = createProgram(gl, NEBULA_VERTEX, NEBULA_FRAGMENT);
  const quad = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quad);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, paintNebula());
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  const corner = program.attrib('a_corner');
  return {
    program,
    /** Draws with the camera uniforms already set by the caller. */
    draw(time, fade) {
      program.set('u_depth', DEPTH).set('u_half', NEBULA_SPAN * DEPTH)
        .set('u_time', time).set('u_fade', fade)
        .set('u_pixels', gl.drawingBufferWidth, gl.drawingBufferHeight)
        .set('u_rose', ...ROSE).set('u_teal', ...TEAL).set('u_milk', ...MILK).setInt('u_tex', 0);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.bindBuffer(gl.ARRAY_BUFFER, quad);
      gl.enableVertexAttribArray(corner);
      gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    },
  };
}
