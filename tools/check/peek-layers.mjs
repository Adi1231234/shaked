// Chen's peek must draw above the "רצתי היום!" button and stay fully on screen,
// while a tap on the button under her still reaches it, on three phone shapes.

const SIZES = [
  { name: 'small phone', width: 360, height: 640 },
  { name: 'phone', width: 390, height: 844 },
  { name: 'landscape phone', width: 844, height: 390 },
];

/** Nothing but Chen is on top at her centre (the layer is let tap-able for the probe). */
const topAtCentre = (page) =>
  page.evaluate(() => {
    const chen = document.querySelector('.chen-peek');
    const was = chen.style.pointerEvents;
    chen.style.pointerEvents = 'auto'; // elementFromPoint skips layers that ignore taps
    const r = chen.getBoundingClientRect();
    const top = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
    chen.style.pointerEvents = was;
    return { chen: !!top && chen.contains(top), tag: top && (top.className.baseVal ?? top.className) };
  });

async function peekAt(page, url, size) {
  const problems = [];
  const fail = (text) => problems.push(`${size.name}: ${text}`);
  await page.setViewportSize({ width: size.width, height: size.height });
  await page.goto(`${url}?now=2027-01-10T12:00`, { waitUntil: 'load' });
  const button = page.locator('.trained-button');
  await button.waitFor({ timeout: 10000 });
  for (let i = 0; i < 5; i++) await page.locator('.hud__kicker').click({ timeout: 10000 });
  await page.locator('.chen-peek.is-in').waitFor({ timeout: 3000 });
  await page.waitForTimeout(800); // the slide in
  const box = await page.locator('.chen-peek').boundingBox();
  const inside = box.x >= -1 && box.y >= -1 && box.x + box.width <= size.width + 1 && box.y + box.height <= size.height + 1;
  if (!inside) fail('Chen is not fully on the screen');
  const top = await topAtCentre(page);
  if (!top.chen) fail(`something covers Chen's centre: ${top.tag}`);
  const at = await button.boundingBox();
  await page.mouse.click(at.x + at.width / 2, at.y + at.height / 2);
  const registered = await page.locator('.trained-note.is-shown').count();
  if (!registered) fail('a tap on the button under Chen did not reach it');
  await page.locator('.chen-peek').waitFor({ state: 'detached', timeout: 9000 });
  return problems;
}

export async function chenPeekLayers(page, url) {
  const problems = [];
  for (const size of SIZES) problems.push(...(await peekAt(page, url, size)));
  return problems;
}
