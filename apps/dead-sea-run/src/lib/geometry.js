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
 * direction), until the box it covers, `boxAt(dx)`, is clear of every box in
 * `blocked`.
 */
export function slideClear(boxAt, blocked, step) {
  let dx = 0;
  while (blocked.some((b) => overlaps(boxAt(dx), b))) dx += step;
  return dx;
}
