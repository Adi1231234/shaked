// The speed lines and dust a sprinting runner leaves, drawn behind her inside
// her own group (so they follow her and stay clear of any other runner's tag).
// shake-sprint.css shows and animates them only while she has `is-sprinting`.

import { el } from '../lib/svg.js';

const LINES = [-1, 1].flatMap((side) =>
  [-78, -62, -46].map((y, n) => ({ x1: side * (20 + n * 2), x2: side * (28 + n * 2), y1: y, y2: y + 7, n })),
);
const DUST = [-10, 10];

export function addTrail({ root }) {
  const lines = LINES.map(({ x1, x2, y1, y2, n }) => el('line', { x1, y1, x2, y2, class: 'sprint__line', style: `--n: ${n}` }));
  const dust = DUST.map((cx, n) => el('ellipse', { cx, cy: -2, rx: 6, ry: 2.5, class: 'sprint__dust', style: `--n: ${n}` }));
  root.insertBefore(el('g', { class: 'runner__sprint' }, [...dust, ...lines]), root.querySelector('.runner__hop'));
}
