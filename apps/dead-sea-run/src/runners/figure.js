// One runner, seen from the front as she runs towards us. The parts that move
// are returned by name so the gait can pose them.

import { el } from '../lib/svg.js';
import { braid, hairBack } from './hair.js';
import { drawnHead } from './head.js';

const limb = (x1, y1, x2, y2, color, width) =>
  el('path', { d: `M${x1},${y1} L${x2},${y2}`, stroke: color, 'stroke-width': width, 'stroke-linecap': 'round' });

function leg(runner, x) {
  return el('g', {}, [
    limb(x, -40, x, -6, runner.leggings ? runner.shorts : runner.skin, 7),
    el('ellipse', { cx: x, cy: -3.5, rx: 6, ry: 4, fill: runner.shoes, stroke: '#00000033', 'stroke-width': 1 }),
  ]);
}

function arm(runner, x) {
  const side = Math.sign(x);
  const sleeve = runner.sleeves ? [limb(x, -67, x + side * 1.4, -61, runner.shirt, 6.5)] : [];
  return el('g', {}, [
    limb(x, -67, x + side * 4, -49, runner.skin, 5),
    ...sleeve,
    el('circle', { cx: x + side * 4, cy: -48, r: 3.2, fill: runner.skin }),
  ]);
}

function torso(runner) {
  return [
    el('rect', { x: -3, y: -74, width: 6, height: 6, fill: runner.skin }),
    el('path', { d: 'M-12,-68 C-12,-72 12,-72 12,-68 L12,-46 L-12,-46 Z', fill: runner.shirt, stroke: '#00000018', 'stroke-width': 0.8 }),
    el('path', { d: 'M-6,-70.6 Q0,-66 6,-70.6', fill: 'none', stroke: runner.accent, 'stroke-width': 1.4 }),
    el('rect', { x: -7, y: -63, width: 14, height: 10, rx: 1.5, fill: '#fffdf6', stroke: '#00000022', 'stroke-width': 0.6 }),
    el('rect', { x: -4.5, y: -60, width: 9, height: 2, fill: runner.accent }),
  ];
}

function medal() {
  return el('g', { class: 'runner__medal' }, [
    el('path', { d: 'M-7,-70 L0,-56 L7,-70', fill: 'none', stroke: '#e63946', 'stroke-width': 3 }),
    el('circle', { cx: 0, cy: -53, r: 5, fill: '#ffd166', stroke: '#e0a100', 'stroke-width': 1.4 }),
  ]);
}

const TAG_BASE = -107;

function tag(runner, shift) {
  const width = 22 + runner.name.length * 9;
  return el('g', { class: 'runner__tag', 'data-shift': shift }, [
    el('rect', { x: -width / 2, y: -132, width, height: 20, rx: 10, fill: runner.accent }),
    el('path', { d: `M-4,-112.5 L${-shift * 0.5},-106 L4,-112.5 Z`, fill: runner.accent }),
    el('text', { y: -117.5, 'text-anchor': 'middle', class: 'runner__name' }, [runner.name]),
  ]);
}

export function figure(runner, tagShift = 0) {
  const legs = [leg(runner, -6), leg(runner, 6)];
  const arms = [arm(runner, -12), arm(runner, 12)];
  const head = el('g', { class: 'runner__head-slot' }, [drawnHead(runner)]);
  const bob = el('g', { class: 'runner__bob' }, [
    ...hairBack(runner),
    ...legs,
    el('path', { d: 'M-12,-48 L12,-48 L13,-34 L2,-34 L0,-38 L-2,-34 L-13,-34 Z', fill: runner.shorts }),
    ...arms,
    ...torso(runner),
    ...braid(runner),
    medal(),
    head,
  ]);
  const hop = el('g', { class: 'runner__hop' }, [el('g', { class: 'runner__idle' }, [bob, tag(runner, tagShift)])]);
  const root = el('g', { class: 'runner', 'data-runner': runner.id, role: 'button', 'aria-label': runner.name }, [
    el('ellipse', { cx: 0, cy: 0, rx: 17, ry: 4.5, fill: '#00000030' }),
    hop,
  ]);
  const parts = { root, hop, bob, legs, arms, head, tag: hop.querySelector('.runner__tag') };
  parts.tail = bob.querySelector('.runner__tail');
  sizeTag(parts, 1);
  return parts;
}

/** Grows the name tag by `k` from its tip, so a far-away name stays readable. */
export function sizeTag(parts, k) {
  const shift = parts.tag.dataset.shift;
  parts.tag.setAttribute('transform', `translate(${shift} ${TAG_BASE}) scale(${k.toFixed(3)}) translate(0 ${-TAG_BASE})`);
}
