// Every star on the page is one of these points: the sky, the stars that
// write her name, their glow, and the shooting stars.

import { PROJECT } from './project.js';

export const POINTS_VERTEX = /* glsl */ `
${PROJECT}
attribute vec3 a_pos;
attribute vec4 a_look;  // size, brightness, twinkle phase, twinkle speed
attribute vec4 a_color; // rgb, appear-at second
uniform float u_dpr; // device px per star px: pixel ratio times the big-screen zoom
uniform float u_time, u_twinkle, u_persp, u_size, u_gain, u_reveal, u_floor;
uniform vec4 u_touch;   // finger xy (px), pull (-) or push (+), reach (px)
uniform vec4 u_shock;   // tap xy (px), seconds since, strength
varying vec3 v_color;
varying float v_alpha;
varying float v_spike;

// A finger moves the sky: pushes stars aside, or gathers them into a slow
// swirl; a tap sends a ring through them. Nothing is stored, so they settle
// back the moment the finger leaves.
vec2 disturb(vec2 px) {
  vec2 d = px - u_touch.xy;
  float f = exp(-dot(d, d) / (u_touch.w * u_touch.w));
  vec2 hand = d * u_touch.z * f + vec2(-d.y, d.x) * max(0.0, -u_touch.z) * f * 0.7;
  vec2 s = px - u_shock.xy;
  float dist = length(s) + 0.001;
  float ring = exp(-pow((dist - u_shock.z * 460.0) / 70.0, 2.0)) * exp(-u_shock.z * 2.0);
  return hand + s / dist * ring * u_shock.w * 26.0;
}

void main() {
  vec2 px = toScreen(a_pos);
  gl_Position = toClip(px + disturb(px));
  float size = a_look.x * u_size * pow(1.0 / a_pos.z, u_persp) * u_dpr * 4.0;
  float twinkle = 1.0 - u_twinkle * 0.6 * (0.5 + 0.5 * sin(u_time * a_look.w + a_look.z));
  float shown = max(u_floor, smoothstep(a_color.w, a_color.w + 1.4, u_reveal));
  // Below 3 device px a star falls between pixels and flickers: keep it
  // 3px wide and hand the lost size back as dimmer light instead.
  float drawn = max(size, 3.0);
  v_alpha = a_look.y * twinkle * shown * u_gain * min(1.0, (size * size) / (drawn * drawn));
  v_color = a_color.rgb;
  v_spike = smoothstep(2.4, 4.2, a_look.x); // only the brightest stars carry rays
  gl_PointSize = a_pos.z < 0.05 ? 0.0 : drawn;
}
`;

export const POINTS_FRAGMENT = /* glsl */ `
precision mediump float;
uniform float u_soft; // 0: a star (hot core, faint halo); 1: a wide soft glow
varying vec3 v_color;
varying float v_alpha;
varying float v_spike;

void main() {
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  float d2 = dot(q, q);
  if (d2 > 1.0) discard;
  float star = exp(-d2 * 18.0) + exp(-d2 * 5.0) * 0.14;
  vec2 a = abs(q);
  float rays = (exp(-a.y * 30.0) * (1.0 - a.x) + exp(-a.x * 30.0) * (1.0 - a.y)) * 0.3 * v_spike;
  float glow = exp(-d2 * 3.5) * (1.0 - d2);
  gl_FragColor = vec4(v_color * mix(star + rays, glow, u_soft) * v_alpha, 1.0);
}
`;
