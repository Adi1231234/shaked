// Compiles a shader pair and wraps it with cached uniform setters, so the
// drawing code reads as `program.use().set('u_time', t)`.

function compile(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    throw new Error(gl.getShaderInfoLog(shader));
  }
  return shader;
}

export function createProgram(gl, vertexSource, fragmentSource) {
  const program = gl.createProgram();
  gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, vertexSource));
  gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, fragmentSource));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(program));
  }

  const locations = new Map();
  const where = (name) => {
    if (!locations.has(name)) locations.set(name, gl.getUniformLocation(program, name));
    return locations.get(name);
  };

  return {
    use() {
      gl.useProgram(program);
      return this;
    },
    /** Sets a float uniform: one value is a float, two a vec2, up to vec4. */
    set(name, ...values) {
      gl[`uniform${values.length}f`](where(name), ...values);
      return this;
    },
    setInt(name, value) {
      gl.uniform1i(where(name), value);
      return this;
    },
    attrib: (name) => gl.getAttribLocation(program, name),
  };
}
