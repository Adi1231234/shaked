// Turns raw pointer events into three gestures: a tap, a drag, and a long
// press (holding still). A press that starts moving becomes a drag; a press
// held still past PRESS_MS becomes a long press and stays one until lifted.

const PRESS_MS = 380;
const MOVE_PX = 12;

export function listenToGestures(target, { tap, drag, press, lift }) {
  let down = null;
  let timer = 0;

  const end = (e, cancelled) => {
    if (!down || e.pointerId !== down.id) return;
    clearTimeout(timer);
    if (!cancelled && !down.moved && !down.pressing) tap(e.clientX, e.clientY);
    lift();
    down = null;
  };

  target.addEventListener('pointerdown', (e) => {
    if (down) return; // one finger leads; a second one is ignored
    down = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: false, pressing: false };
    target.setPointerCapture?.(e.pointerId);
    timer = setTimeout(() => {
      down.pressing = true;
      press(down.x, down.y, true);
    }, PRESS_MS);
  });

  target.addEventListener('pointermove', (e) => {
    if (!down || e.pointerId !== down.id) return;
    if (!down.moved && Math.hypot(e.clientX - down.x, e.clientY - down.y) > MOVE_PX) {
      down.moved = true;
      if (!down.pressing) clearTimeout(timer);
    }
    down.x = e.clientX;
    down.y = e.clientY;
    if (down.pressing) press(down.x, down.y, false);
    else if (down.moved) drag(down.x, down.y);
  });

  target.addEventListener('pointerup', (e) => end(e, false));
  target.addEventListener('pointercancel', (e) => end(e, true));
}
