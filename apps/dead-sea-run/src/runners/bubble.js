// The speech bubble every call-out uses: cheers, Chen's words, her peek.

/** The middle of the top of her name tag on screen, where it rests between bounces. */
export function tagTop({ parts }) {
  const rect = parts.tag.node.querySelector('rect');
  const box = rect.getBBox();
  // from the jump down: the idle bounce (a CSS animation below it) left out
  const toScreen = parts.hop.getScreenCTM().multiply(parts.tag.node.transform.baseVal.consolidate().matrix);
  return new DOMPoint(box.x + box.width / 2, box.y).matrixTransform(toScreen);
}

/** A bubble with `text`, its bottom edge just above (x, y), kept on screen, gone after `ms`. */
export function say(x, y, text, ms = 1600) {
  const node = document.createElement('div');
  node.className = 'shout';
  node.textContent = text;
  node.style.top = `${y}px`;
  node.style.animationDuration = `${ms}ms`;
  document.body.append(node);
  const half = node.offsetWidth / 2 + 8;
  node.style.left = `${Math.min(Math.max(x, half), innerWidth - half)}px`;
  node.addEventListener('animationend', () => node.remove());
}
