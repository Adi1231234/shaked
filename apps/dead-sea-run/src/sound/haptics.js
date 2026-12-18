// A short buzz on phones that can. Safari on the iPhone has no vibration API
// (navigator.vibrate is not there at all), so iPhones simply skip it.

export function buzz(pattern) {
  if (typeof navigator.vibrate === 'function') navigator.vibrate(pattern);
}
