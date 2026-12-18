// Small values kept on this device between visits, as JSON in localStorage.
// Storage can be missing or full (private browsing, a locked-down phone): then
// reads give the fallback and writes are dropped, and the page carries on.

export function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // nowhere to keep it: it lasts until the page is closed
  }
}
