// Confetti on one canvas. The frame loop only runs while pieces are in the
// air, so an idle page costs nothing.

import { pick } from '../lib/math.js';
import { reducedMotion } from '../lib/motion.js';

const COLORS = ['#ff4d6d', '#ffd166', '#2ec4b6', '#ff8fa3', '#ffffff', '#4cc9f0'];
const GRAVITY = 900;

export function createConfetti(canvas) {
  const ctx = canvas.getContext('2d');
  const pieces = [];
  let running = false;
  let last = 0;

  function resize() {
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = innerWidth * ratio;
    canvas.height = innerHeight * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function draw(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    for (let i = pieces.length - 1; i >= 0; i--) {
      const p = pieces[i];
      p.vy += GRAVITY * p.drag * dt;
      p.vx *= 1 - 1.2 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.spin += p.turn * dt;
      if (p.y > innerHeight + 30) pieces.splice(i, 1);
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.spin);
      ctx.scale(1, Math.cos(p.spin * 1.7));
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      ctx.restore();
    }
    running = pieces.length > 0;
    if (running) requestAnimationFrame(draw);
  }

  function launch() {
    if (running) return;
    running = true;
    last = performance.now();
    requestAnimationFrame(draw);
  }

  /** Throws `amount` (1 = a big handful) of pieces up from x, y. */
  function burst(x, y, amount = 1, colors = COLORS) {
    if (reducedMotion()) return;
    for (let i = 0; i < 90 * amount; i++) {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.9;
      const speed = 300 + Math.random() * 520 * Math.sqrt(amount);
      pieces.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 6 + Math.random() * 7,
        spin: Math.random() * 6,
        turn: (Math.random() - 0.5) * 14,
        drag: 0.55 + Math.random() * 0.3,
        color: pick(colors),
      });
    }
    launch();
  }

  resize();
  addEventListener('resize', resize);
  return { burst };
}
