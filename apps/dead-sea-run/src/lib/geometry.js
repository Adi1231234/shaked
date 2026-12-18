// Plane geometry the layout needs.

/**
 * Whether (x, y) is inside a closed polygon of [x, y] points, by the same
 * non-zero winding rule SVG fills a path with, so "inside" here is exactly
 * what the drawn shape covers, folds included.
 */
export function inside(points, x, y) {
  let winding = 0;
  for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
    const [[x1, y1], [x2, y2]] = [points[j], points[i]];
    const side = (x2 - x1) * (y - y1) - (x - x1) * (y2 - y1);
    if (y1 <= y && y2 > y && side > 0) winding++;
    else if (y1 > y && y2 <= y && side < 0) winding--;
  }
  return winding !== 0;
}

/** Whether two {left, right, top, bottom} boxes share any area. */
export const overlaps = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;

/**
 * How far to slide something sideways, `step` at a time (its sign is the
 * direction), until what it covers, `boxAt(dx)` (one box or a list), is
 * clear of every box in `blocked`.
 */
export function slideClear(boxAt, blocked, step) {
  const clear = (dx) => [boxAt(dx)].flat().every((box) => !blocked.some((b) => overlaps(box, b)));
  let dx = 0;
  while (!clear(dx)) dx += step;
  return dx;
}

/** `n` + 1 points along the cubic Bezier curve [start, control, control, end]. */
export function cubicPoints([p0, c1, c2, p3], n) {
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n;
    const u = 1 - t;
    const w = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
    return [0, 1].map((k) => w[0] * p0[k] + w[1] * c1[k] + w[2] * c2[k] + w[3] * p3[k]);
  });
}
