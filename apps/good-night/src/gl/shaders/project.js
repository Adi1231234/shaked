// The camera, shared by every shader: where a world point lands on screen.
//
// It is a window, not a turning head. Tilting the phone slides the eye by
// u_cam while the plane of the words (z = 1) stays pinned to the glass, so
// the words hold still, far stars slide the most, and anything nearer than
// the words slides the other way. u_spin turns the sky about the centre,
// slow as the real one.

export const PROJECT = /* glsl */ `
uniform vec2 u_view;   // canvas size in CSS px
uniform float u_scale; // CSS px per world unit on the plane of the words
uniform vec2 u_cam;    // eye offset from the tilt, world units
uniform float u_spin;  // sky rotation, radians

vec2 toScreen(vec3 p) {
  float c = cos(u_spin);
  float s = sin(u_spin);
  vec2 xy = mat2(c, s, -s, c) * p.xy;
  vec2 onGlass = (xy - u_cam) / p.z + u_cam;
  return u_view * 0.5 + onGlass * u_scale;
}

vec4 toClip(vec2 px) {
  vec2 c = px / u_view * 2.0 - 1.0;
  return vec4(c.x, -c.y, 0.0, 1.0);
}
`;
