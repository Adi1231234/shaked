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
