// A light tick under her finger where the phone can do it (Android). iPhones
// have no web vibration, so there it is simply silent.

export function buzz(pattern) {
  if (typeof navigator.vibrate === 'function') navigator.vibrate(pattern);
}
