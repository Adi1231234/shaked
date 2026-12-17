// Lets her finger disturb the stars of the words. Each star carries a small
// offset on a spring (in CSS px): dragging pushes the stars aside, a long
// press draws them into a slow swirl around the finger, a tap knocks them
// outward, and the spring always brings every star back to its letter.

const SPRING = 20;
const DAMPING = 5; // a touch under critical: they overshoot once, softly
const PUSH = 5200;
const PULL = 34;
const SWIRL = 26;
const KICK = 720;

export function createJostle(n) {
  return { off: new Float32Array(n * 2), vel: new Float32Array(n * 2) };
}

/** One physics step for star i, which sits at (px, py) on screen before its offset. */
export function stepJostle(j, i, px, py, dt, hand) {
  const k = i * 2;
  let ax = -SPRING * j.off[k] - DAMPING * j.vel[k];
  let ay = -SPRING * j.off[k + 1] - DAMPING * j.vel[k + 1];
  if (hand.power > 0.001) {
    const dx = px + j.off[k] - hand.x;
    const dy = py + j.off[k + 1] - hand.y;
    const d2 = dx * dx + dy * dy;
    const f = Math.exp(-d2 / (hand.reach * hand.reach)) * hand.power;
    if (hand.mode === 'push') {
      const d = Math.sqrt(d2) + 1;
      ax += (dx / d) * PUSH * f;
      ay += (dy / d) * PUSH * f;
    } else {
      ax += (-dx * PULL - dy * SWIRL) * f;
      ay += (-dy * PULL + dx * SWIRL) * f;
    }
  }
  j.vel[k] += ax * dt;
  j.vel[k + 1] += ay * dt;
  j.off[k] += j.vel[k] * dt;
  j.off[k + 1] += j.vel[k + 1] * dt;
}

/** A tap at (x, y): every star near it is flung outward. */
export function kick(j, i, px, py, x, y) {
  const dx = px - x;
  const dy = py - y;
  const d = Math.hypot(dx, dy) + 1;
  const f = Math.exp(-(d * d) / (150 * 150)) * KICK;
  j.vel[i * 2] += (dx / d) * f;
  j.vel[i * 2 + 1] += (dy / d) * f;
}
