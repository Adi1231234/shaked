// Hair, drawn to match each of them, in two layers: what frames a drawn face,
// and what falls below the neck onto her shoulders. The second layer stays
// when her photo replaces the face, and starts exactly where the hair in the
// photo is cut off, so the real hair carries on into the drawn hair.

import { mixColor } from '../lib/math.js';
import { el, scallop } from '../lib/svg.js';

const STYLES = {
  // Shaked: long, loose and wavy, falling over both shoulders
  long: {
    front: 'M-14,-80 C-16,-100 16,-100 14,-80 C14,-76 14,-73 13,-70 C11,-76 9,-85 2,-89 ' +
      'L0,-87.5 L-2,-89 C-9,-85 -11,-76 -13,-70 C-14,-73 -14,-76 -14,-80 Z',
    // each lock starts as wide as the hair in her photo where it is cut off
    locks: [
      'M-20.3,-76 C-22.5,-70 -19,-66 -21.5,-61 C-23,-58 -20,-55 -18.5,-54.5 C-19.5,-57 -17.5,-58 -16,-56 ' +
        'C-15.5,-58.5 -13,-58.5 -12.5,-56.5 C-12,-60 -9.5,-61 -9.8,-63 C-9.5,-67 -6.8,-70 -6.8,-76 Z',
      'M7,-76 C7,-70 9.5,-67 9.2,-63 C9,-61 11,-60 11.5,-58 C12.5,-59.5 14.5,-59 15,-57.5 ' +
        'C16.5,-59 17.5,-60.5 16.5,-63 C15.5,-66 17,-70 15,-76 Z',
    ],
    // how far the locks reach to either side of her centre
    reach: 22.5,
    // a few strands, so the drawn hair has some of the texture of the real hair above it
    strands: [
      ['M-16.5,-74 C-17.5,-69 -15,-64 -17,-58.5', 0.22],
      ['M-11,-74 C-11.5,-69 -10,-65 -11.5,-60', -0.3],
      ['M11.5,-74 C11.5,-70 13,-66 12.5,-61', 0.22],
    ],
  },
  // Chen: dark curls, most of them over her right shoulder (the viewer's
  // left), where the curls in her photo reach the cut; a few peek out behind
  // her neck on the other side
  curly: {
    front: scallop([
      [-15, -75], [-17.5, -82], [-16.5, -89], [-12, -96], [-5, -99.5], [3, -99.5], [10, -97], [15.5, -91],
      [17.5, -83], [15.5, -75], [13, -81], [9, -87], [2, -89], [-5, -88.5], [-10.5, -85], [-13, -79],
    ], 0.6),
    locks: [
      scallop([[-18.4, -76], [-15.5, -77], [-12.5, -77.2], [-9.5, -77], [-6.7, -76], [-7.3, -73], [-8.2, -70],
        [-8.6, -67], [-8.4, -64], [-8.9, -61], [-10, -58.3], [-12.6, -56.6], [-15.4, -56], [-18.2, -57], [-20.3, -59],
        [-21.6, -61.8], [-22, -64.8], [-22.2, -67.8], [-21.8, -70.8], [-20.6, -73.6]], 0.6),
      scallop([[7, -76], [9.5, -77], [12, -77], [14.5, -76], [15.8, -73.5], [16.6, -70.6], [16.8, -67.6], [16.4, -64.6],
        [15, -62], [12.6, -61], [10.2, -61.6], [8.6, -63.8], [8.2, -66.8], [7.8, -70], [7.4, -73]], 0.6),
    ],
    reach: 22.5,
    // her curls are their own texture: no strands drawn over them
    strands: [],
  },
  // Zohar: pulled back with a middle part into one long braid
  braid: {
    front: 'M-14,-83 C-16,-100 16,-100 14,-83 C10,-88 3,-90.5 0,-88.5 C-3,-90.5 -10,-88 -14,-83 Z',
    braid: true,
    reach: 13.5,
  },
};

// Where the braid hangs from (her right shoulder, the viewer's left), for
// the gait to swing it.
export const BRAID_PIVOT = [-7.5, -74];

const path = (d, color) => el('path', { d, fill: color });

/** How far her hair below the neck reaches to either side of her centre. */
export const hairReach = (runner) => STYLES[runner.hairStyle].reach;

export const hairFront = (runner) => path(STYLES[runner.hairStyle].front, runner.hair);

function braid(runner) {
  const links = [-71, -65.5, -60, -54.5].map((y, i) =>
    el('ellipse', { cx: -7.5 - i * 1.1 - (i % 2) * 0.8, cy: y, rx: 2.9, ry: 3.4, fill: runner.hair, stroke: '#00000040', 'stroke-width': 0.6 }),
  );
  return el('g', { class: 'runner__tail' }, [
    ...links,
    el('rect', { x: -13.2, y: -51.5, width: 4, height: 2.2, rx: 1, fill: runner.accent }),
    el('path', { d: 'M-10,-49.5 L-9,-45 L-13.5,-45 L-12.5,-49.5 Z', fill: runner.hair }),
  ]);
}

/** The hair below her neck: the braid over her shoulder, or loose locks. */
export function hairDown(runner) {
  const style = STYLES[runner.hairStyle];
  if (style.braid) return [braid(runner)];
  // positive: a lighter strand, negative: a darker one
  const strand = ([d, tone]) => el('path', {
    d, fill: 'none', 'stroke-width': 1.1, 'stroke-linecap': 'round', opacity: 0.8,
    stroke: mixColor(runner.hair, tone > 0 ? '#ffffff' : '#000000', Math.abs(tone)),
  });
  return [...style.locks.map((d) => path(d, runner.hair)), ...style.strands.map(strand)];
}
