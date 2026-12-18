// One runner, seen from the front as she runs towards us. The parts that move
// are returned by name so the gait can pose them. Chen, who cheers rather
// than runs, is drawn by the same figure without a race number or medal.

import { el } from '../lib/svg.js';
import { hairDown } from './hair.js';
import { drawnHead, NECK_Y } from './head.js';
import { wornMedal } from './medal.js';
import { nameTag } from './tags.js';

const limb = (x1, y1, x2, y2, color, width) =>
  el('path', { d: `M${x1},${y1} L${x2},${y2}`, stroke: color, 'stroke-width': width, 'stroke-linecap': 'round' });

function leg(runner, x) {
  return el('g', {}, [
    limb(x, -40, x, -6, runner.leggings ? runner.shorts : runner.skin, 7),
    el('ellipse', { cx: x, cy: -3.5, rx: 6, ry: 4, fill: runner.shoes, stroke: '#00000033', 'stroke-width': 1 }),
  ]);
}

/** Where the hand of the arm hanging from shoulder x is, before any pose turns it. */
export const handAt = (x) => [x + Math.sign(x) * 4, -48];

function arm(runner, x) {
  const side = Math.sign(x);
  const [hx, hy] = handAt(x);
  // a cardigan covers her arm down to the wrist, a T-shirt only the top of it
  const sleeve = runner.cardigan
    ? [limb(x, -67, x + side * 3.3, -52, runner.cardigan, 6.5)]
    : runner.sleeves ? [limb(x, -67, x + side * 1.4, -61, runner.shirt, 6.5)] : [];
  return el('g', {}, [
    limb(x, -67, hx, hy - 1, runner.skin, 5),
    ...sleeve,
    el('circle', { cx: hx, cy: hy, r: 3.2, fill: runner.skin }),
  ]);
}

// an open cardigan over her top, the top showing down the middle
const cardigan = (color) =>
  ['M-12,-68 C-12,-72 -7.5,-72.4 -5,-71.6 L-3.2,-46 L-12,-46 Z', 'M12,-68 C12,-72 7.5,-72.4 5,-71.6 L3.2,-46 L12,-46 Z']
    .map((d) => el('path', { d, fill: color, stroke: '#00000022', 'stroke-width': 0.6 }));

// the neckline in her colour and the race number: only for those running
const raceKit = (runner) => [
  el('path', { d: 'M-6,-70.6 Q0,-66 6,-70.6', fill: 'none', stroke: runner.accent, 'stroke-width': 1.4 }),
  el('rect', { x: -7, y: -63, width: 14, height: 10, rx: 1.5, fill: '#fffdf6', stroke: '#00000022', 'stroke-width': 0.6 }),
  el('rect', { x: -4.5, y: -60, width: 9, height: 2, fill: runner.accent }),
];

/** Whether she runs the race (wears a number and gets a medal). */
const racing = (runner) => runner.bib !== false;

function torso(runner) {
  return [
    // as wide as her real neck, so a photo cut at the neck carries on into it
    el('rect', { x: -runner.neck / 2, y: NECK_Y - 2, width: runner.neck, height: 8, fill: runner.skin }),
    el('path', { d: 'M-12,-68 C-12,-72 12,-72 12,-68 L12,-46 L-12,-46 Z', fill: runner.shirt, stroke: '#00000018', 'stroke-width': 0.8 }),
    ...(runner.cardigan ? cardigan(runner.cardigan) : []),
    ...(racing(runner) ? raceKit(runner) : []),
  ];
}

export function figure(runner) {
  const legs = [leg(runner, -6), leg(runner, 6)];
  const arms = [arm(runner, -12), arm(runner, 12)];
  const head = el('g', { class: 'runner__head-slot' }, [drawnHead(runner)]);
  const bob = el('g', { class: 'runner__bob' }, [
    ...legs,
    el('path', { d: 'M-12,-48 L12,-48 L13,-34 L2,-34 L0,-38 L-2,-34 L-13,-34 Z', fill: runner.shorts }),
    ...arms,
    ...torso(runner),
    ...hairDown(runner),
    ...(racing(runner) ? [wornMedal()] : []),
    head,
  ]);
  const tag = nameTag(runner);
  // a turn (spinning, lying back) turns her body only: the tag rises and falls
  // with her but always stays upright and readable
  const turn = el('g', { class: 'runner__turn' }, [bob]);
  const hop = el('g', { class: 'runner__hop' }, [el('g', { class: 'runner__idle' }, [turn, tag.node])]);
  const root = el('g', { class: 'runner', 'data-runner': runner.id, role: 'button', 'aria-label': runner.name }, [
    el('ellipse', { cx: 0, cy: 0, rx: 17, ry: 4.5, fill: '#00000030', class: 'runner__shadow' }),
    hop,
  ]);
  return { root, hop, turn, bob, legs, arms, head, tag, tail: bob.querySelector('.runner__tail') };
}
