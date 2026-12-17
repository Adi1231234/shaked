// Sets one phrase on an offscreen canvas the size of the screen and returns
// its pixels: the shape the stars will fill. In portrait "לילה טוב" sits on
// the first line and her name, a little larger, on the second; in landscape
// it is one line. Also reports which line a given height belongs to, so the
// stars can arrive in reading order, and where the words end.

import { FONT, cssFont } from './font.js';

export const FOCUS_Y = 0.44; // the words are centred a little above the middle
const NAME_SCALE = 1.25;
const MAX_WIDTH = 0.84;
const MAX_HEIGHT = 0.36;

const canvas = document.createElement('canvas');
const ctx = canvas.getContext('2d', { willReadFrequently: true });

function splitLines(phrase, portrait) {
  if (!portrait) return [phrase];
  const words = phrase.split(' ');
  return [words.slice(0, 2).join(' '), words.slice(2).join(' ')];
}

export function inkPhrase(phrase, { width, height }) {
  const w = Math.round(width);
  const h = Math.round(height);
  canvas.width = w;
  canvas.height = h;
  const lines = splitLines(phrase, width / height < 1.1);
  const scales = lines.map((_, i) => (i === 1 ? NAME_SCALE : 1));

  ctx.font = cssFont(100);
  const widest = Math.max(...lines.map((l, i) => ctx.measureText(l).width * scales[i]));
  const tallEm = scales.reduce((sum, s) => sum + s, 0) * FONT.lineHeight;
  const size = Math.min((MAX_WIDTH * w * 100) / widest, (MAX_HEIGHT * h) / tallEm);

  ctx.fillStyle = '#fff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.direction = 'rtl';
  const breaks = [];
  let y = FOCUS_Y * h - (tallEm * size) / 2;
  lines.forEach((line, i) => {
    const lineHeight = size * scales[i] * FONT.lineHeight;
    ctx.font = cssFont(size * scales[i]);
    ctx.fillText(line, w / 2, y + lineHeight / 2);
    y += lineHeight;
    breaks.push(y);
  });

  const lineOf = (py) => Math.max(0, breaks.findIndex((b) => py < b));
  return { image: ctx.getImageData(0, 0, w, h), lineOf, lines: lines.length, bottom: y };
}
