// Whether she asked her phone for less motion. The lines still come and go
// then, by fading in place; nothing flies, tilts, spins or twinkles.

export const prefersCalm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
