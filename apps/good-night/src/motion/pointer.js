// On a computer the mouse stands in for the tilt: its position across the
// window maps to the same -1..1 range. Touch is ignored - a finger on a phone
// should not fight the gyroscope.

export function listenToPointer(onPoint) {
  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    onPoint((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1);
  });
  document.documentElement.addEventListener('mouseleave', () => onPoint(0, 0));
}
