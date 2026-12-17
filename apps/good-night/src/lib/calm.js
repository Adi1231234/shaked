// Whether she asked her phone for less motion. The text still cycles then;
// the parallax, twinkle, clouds and shooting stars stay still.

export const prefersCalm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
