// The Judean desert on the west shore: the plateau, Masada, the foothills.
// Across the water, the mountains of Moab.

import { el } from '../lib/svg.js';
import { DEPTH, layer } from './layer.js';
import { ridge, shape, smooth } from './shapes.js';
import { paint } from './tint.js';

const MASADA =
  'M406,472 L420,446 L428,420 L436,398 L446,389 L470,388 L500,386 L530,387 L540,393 ' +
  'L548,414 L556,440 L574,472 Z';
const MASADA_EAST = 'M530,387 L540,393 L548,414 L556,440 L574,472 L550,472 L543,436 L536,404 Z';

/** A ridge with a thin sunlit rim along its crest. */
function crest(points, color, rim) {
  return [
    shape(ridge(points, 900), color),
    shape(smooth(points), rim, { fill: 'none', 'stroke-width': 2.5, opacity: 0.7 }),
  ];
}

function moab() {
  return layer(DEPTH.moab, [
    shape(ridge([[560, 440], [640, 414], [720, 402], [800, 410], [880, 392], [960, 402], [1040, 388], [1120, 400], [1200, 394]], 446), '#c9a6c0'),
    shape(ridge([[600, 446], [700, 430], [820, 436], [940, 424], [1060, 432], [1200, 426]], 448), '#b996b4'),
  ]);
}

function masada() {
  return layer(DEPTH.masada, [
    shape(ridge([[0, 378], [70, 368], [140, 382], [220, 366], [300, 384], [370, 394], [440, 410], [530, 428], [600, 444], [660, 480]], 480), '#d3a27c'),
    shape(MASADA, '#b8805d'),
    shape(MASADA_EAST, '#c98d65'),
    shape('M446,389 L530,387', '#8f5c41', { fill: 'none', 'stroke-width': 3 }),
    shape('M429,420 L548,416 M421,446 L556,442', '#f0c39a', { fill: 'none', 'stroke-width': 1.6, opacity: 0.55 }),
  ]);
}

function haze(defs) {
  const stops = [[0, 0], [0.55, 0.45], [1, 0]].map(([offset, opacity]) =>
    paint(el('stop', { offset, 'stop-opacity': opacity }), '#fff1df', { attr: 'stop-color' }),
  );
  defs.append(el('linearGradient', { id: 'haze', x1: 0, y1: 0, x2: 0, y2: 1 }, stops));
  return el('rect', { y: 340, width: 1200, height: 190, fill: 'url(#haze)' });
}

function foothills() {
  return layer(
    DEPTH.ground,
    [
      ...crest([[0, 462], [100, 448], [200, 462], [300, 452], [400, 470], [500, 484], [600, 494], [700, 506], [800, 520]], '#dcac7e', '#f2cd9f'),
      ...crest([[0, 540], [100, 516], [200, 536], [300, 526], [380, 548], [440, 592], [478, 652], [496, 730], [508, 900]], '#e7bc8a', '#f8dbb0'),
    ],
    'foothills',
  );
}

export function buildHills(defs) {
  const mid = foothills();
  mid.setAttribute('clip-path', 'url(#land)');
  return { far: moab(), back: masada(), haze: layer(DEPTH.masada, [haze(defs)], 'haze'), mid };
}
