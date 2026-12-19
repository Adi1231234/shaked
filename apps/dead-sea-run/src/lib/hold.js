// A press that is held: onHold fires once the finger or mouse has stayed down
// on `node` for `ms` without wandering off. The click that ends such a press
// is swallowed, so holding is never also a tap.

export const HOLD_MS = 600;
const WANDER = 10; // px the pointer may drift and still count as held

export function onHold(node, onHold, ms = HOLD_MS) {
  let timer = 0;
  let from = null;
  let held = false;
  const cancel = () => {
    clearTimeout(timer);
    from = null;
  };

  node.addEventListener('pointerdown', (e) => {
    held = false;
    from = { x: e.clientX, y: e.clientY };
    clearTimeout(timer);
    timer = setTimeout(() => {
      held = true;
      from = null;
      onHold();
    }, ms);
  });
  node.addEventListener('pointermove', (e) => {
    if (from && Math.hypot(e.clientX - from.x, e.clientY - from.y) > WANDER) cancel();
  });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach((type) => node.addEventListener(type, cancel));
  // no long-press menu on a phone
  node.addEventListener('contextmenu', (e) => e.preventDefault());
  // capture on the document: it runs before any tap listener on the node itself
  document.addEventListener(
    'click',
    (e) => {
      if (!held || !node.contains(e.target)) return;
      held = false;
      e.stopPropagation();
    },
    true,
  );
}
