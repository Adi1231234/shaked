// A run of stars in one GPU buffer, drawn as points. Every star is 11 floats:
//   position  x, y, z (world units, z = distance, 1 = the plane of the words)
//   look      size (CSS px), brightness, twinkle phase, twinkle speed
//   colour    r, g, b, and the second of the opening at which it appears
// Fixed batches are filled once; live ones are refilled every frame.

export const STRIDE = 11;
const LAYOUT = [['a_pos', 3, 0], ['a_look', 4, 3], ['a_color', 4, 7]];

export function createBatch(gl, capacity, { live = false } = {}) {
  const data = new Float32Array(capacity * STRIDE);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, data.byteLength, live ? gl.DYNAMIC_DRAW : gl.STATIC_DRAW);
  let count = 0;

  return {
    data,
    get count() { return count; },
    reset() { count = 0; },
    /** Appends one star; extra stars beyond the capacity are dropped. */
    push(x, y, z, size, bright, phase, speed, r, g, b, appear) {
      if (count >= capacity) return;
      const o = count * STRIDE; // written field by field: no array per star per frame
      data[o] = x; data[o + 1] = y; data[o + 2] = z;
      data[o + 3] = size; data[o + 4] = bright; data[o + 5] = phase; data[o + 6] = speed;
      data[o + 7] = r; data[o + 8] = g; data[o + 9] = b; data[o + 10] = appear;
      count += 1;
    },
    upload() {
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, data.subarray(0, count * STRIDE));
    },
    /** Draws the first `n` stars (all by default) with the given point program. */
    draw(points, n = count) {
      if (!n) return;
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      for (const [name, size, offset] of LAYOUT) {
        const loc = points.attrib(name);
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, size, gl.FLOAT, false, STRIDE * 4, offset * 4);
      }
      gl.drawArrays(gl.POINTS, 0, Math.min(n, count));
    },
  };
}
