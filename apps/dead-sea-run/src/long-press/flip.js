// The move for a long press: a head-over-heels flip in the air. Only her body
// turns, so her name tag stays upright and readable.

import { easeInOut } from '../lib/math.js';
import { tween } from '../lib/motion.js';
import { arc, lift } from '../runners/moves.js';
import { perform } from '../runners/stage.js';
import { feedback } from '../sound/feedback.js';

const FLIP_MS = 900;
const HEIGHT = 46; // body units, higher than the cheer's hop
const MIDDLE = -45; // she turns about the middle of her body

/** Flips if she is free; a flip asked for mid-act is let go. */
export const flip = (member) =>
  perform([member], async () => {
    const { parts } = member;
    feedback('flip');
    parts.root.classList.add('is-flipping');
    await tween(FLIP_MS, (t) => lift(parts, arc(t, HEIGHT), `rotate(${(360 * easeInOut(t)).toFixed(1)} 0 ${MIDDLE})`));
    lift(parts, 0);
    parts.root.classList.remove('is-flipping');
  });
