// The face her name is written in, loaded by index.html from Google Fonts.
// The canvas only sets text in a face that has finished loading, so the
// stars wait for it (but never longer than a few seconds: a slow network
// gets the phone's own Hebrew face rather than an empty sky).

export const FONT = { family: 'Bellefair', weight: 400, lineHeight: 1.05 };

const WAIT_MS = 3500;

export function fontReady() {
  const load = document.fonts
    ? document.fonts.load(`${FONT.weight} 80px "${FONT.family}"`, 'לילה טוב שולמית')
    : Promise.resolve();
  const timeout = new Promise((resolve) => setTimeout(resolve, WAIT_MS));
  return Promise.race([load.catch(() => {}), timeout]);
}

export const cssFont = (px) => `${FONT.weight} ${px}px "${FONT.family}", sans-serif`;
