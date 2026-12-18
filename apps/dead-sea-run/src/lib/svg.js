// One way to make SVG nodes, so no module hand-rolls createElementNS.

const NS = 'http://www.w3.org/2000/svg';

/** el('circle', { r: 4 }, [children]) */
export function el(tag, attrs = {}, children = []) {
  const node = document.createElementNS(NS, tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value !== undefined && value !== null) node.setAttribute(key, value);
  }
  for (const child of children) node.append(child);
  return node;
}

/** Turns [[x, y], ...] into a closed path. */
export const polygon = (points) =>
  `M${points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join('L')}Z`;

export const translate = (x, y, scale = 1) =>
  `translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${scale.toFixed(3)})`;

/**
 * A closed outline through [[x, y], ...] (clockwise on screen) whose every
 * edge bulges outwards in a round bump: curls, clouds, a scalloped edge.
 */
export function scallop(points, bulge = 0.62) {
  const arcs = points.map(([x2, y2], i) => {
    const [x1, y1] = points.at(i - 1);
    const r = (Math.hypot(x2 - x1, y2 - y1) * bulge).toFixed(2);
    return `A${r},${r} 0 0 1 ${x2},${y2}`;
  });
  return `M${points.at(-1).join(',')}${arcs.join('')}Z`;
}
