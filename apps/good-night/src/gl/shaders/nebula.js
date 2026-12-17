// The faint light behind the stars: one big painted sheet far away. Its
// three channels are masks (rose gas, teal gas, the milky way's glow) that
// the shader colours, so the colours can breathe slowly without repainting.

import { PROJECT } from './project.js';

export const NEBULA_VERTEX = /* glsl */ `
${PROJECT}
attribute vec2 a_corner;
uniform float u_depth, u_half;
varying vec2 v_uv;

void main() {
  v_uv = a_corner * 0.5 + 0.5;
  gl_Position = toClip(toScreen(vec3(a_corner * u_half, u_depth)));
}
`;

export const NEBULA_FRAGMENT = /* glsl */ `
precision mediump float;
uniform sampler2D u_tex;
uniform float u_time, u_fade;
uniform vec2 u_pixels; // drawing buffer size, device px
uniform vec3 u_rose, u_teal, u_milk;
varying vec2 v_uv;

float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

void main() {
  vec3 m = texture2D(u_tex, v_uv).rgb;
  float breath = 0.5 + 0.5 * sin(u_time * 0.045);
  vec3 rose = mix(u_rose, u_teal, breath * 0.35);
  vec3 teal = mix(u_teal, u_rose, (1.0 - breath) * 0.25);
  vec3 col = m.r * rose + m.g * teal + m.b * u_milk;
  vec2 c = gl_FragCoord.xy / u_pixels - 0.5;
  col *= 1.0 - dot(c, c) * 0.9; // the edges of the window fall darker
  col *= u_fade;
  // Dither: a dark slow gradient in 8 bits shows bands; noise hides them.
  col += (hash(gl_FragCoord.xy + fract(u_time) * 61.0) - 0.5) * (1.6 / 255.0);
  gl_FragColor = vec4(max(col, 0.0), 1.0);
}
`;
