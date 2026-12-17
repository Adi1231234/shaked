// Where each runner sits relative to the road's centre line: across the
// road (`side`), a step behind (`lag`), and which way her name tag leans so
// the two tags never cover each other.

/** The runners are drawn a bit larger than life next to the road. */
export const SIZE = 1.3;

/** Name tags never shrink below this, however far up the road she is. */
export const MIN_TAG = 0.6;

export const LANES = [
  { side: 17, lag: 0, tag: -16 },
  { side: -17, lag: 0.004, tag: 16 },
];
