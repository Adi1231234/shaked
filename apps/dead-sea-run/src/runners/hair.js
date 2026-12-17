// Hair, drawn to match each of them, in up to three layers: what falls behind
// the shoulders, what frames the face, and a braid over the shoulder.
// The back and the braid stay when a photo replaces the face, so the photo
// sits on the same silhouette.

import { el } from '../lib/svg.js';

const STYLES = {
  // long, loose and wavy, falling behind the shoulders
  long: {
    back: 'M-14,-94 C-23,-84 -21,-70 -23,-56 C-20,-52 -17,-57 -14,-53 C-11,-57 -8,-54 -5,-58 ' +
      'L5,-58 C8,-54 11,-57 14,-53 C17,-57 20,-52 23,-56 C21,-70 23,-84 14,-94 Z',
    front: 'M-14,-80 C-16,-100 16,-100 14,-80 C14,-76 14,-73 13,-70 C11,-76 9,-85 2,-89 ' +
      'L0,-87.5 L-2,-89 C-9,-85 -11,-76 -13,-70 C-14,-73 -14,-76 -14,-80 Z',
  },
  // pulled back with a middle part into one long braid
  braid: {
    front: 'M-14,-83 C-16,-100 16,-100 14,-83 C10,-88 3,-90.5 0,-88.5 C-3,-90.5 -10,-88 -14,-83 Z',
    braid: true,
  },
};

const path = (d, color) => el('path', { d, fill: color });

export const hairBack = (runner) => (STYLES[runner.hairStyle].back ? [path(STYLES[runner.hairStyle].back, runner.hair)] : []);

export const hairFront = (runner) => path(STYLES[runner.hairStyle].front, runner.hair);

/** The braid over her shoulder, which swings as she runs (see gait.js). */
export function braid(runner) {
  if (!STYLES[runner.hairStyle].braid) return [];
  const links = [-72, -66.5, -61, -55.5].map((y, i) =>
    el('ellipse', { cx: 10 - (i % 2) * 1.2, cy: y, rx: 3.4, ry: 3.6, fill: runner.hair, stroke: '#00000040', 'stroke-width': 0.6 }),
  );
  return [
    el('g', { class: 'runner__tail' }, [
      ...links,
      el('rect', { x: 8, y: -52.5, width: 4, height: 2.2, rx: 1, fill: runner.accent }),
      el('path', { d: 'M11,-50.5 L12.5,-46 L8,-46 L9.5,-50.5 Z', fill: runner.hair }),
    ]),
  ];
}

// Where the braid hangs from, for the gait to swing it.
export const BRAID_PIVOT = [10, -76];
