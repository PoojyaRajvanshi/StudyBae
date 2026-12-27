// Lecture-watched state only, kept apart from mastery. Uses its own key.
export const KEY = 'studybae.watched.v1';

// Returns null if saved data is unreadable, so it is never overwritten.
export function loadWatched(storage = globalThis.localStorage) {
  try {
    const raw = storage.getItem(KEY);
    if (raw === null) return {};
    const data = JSON.parse(raw);
    return data && typeof data === 'object' && !Array.isArray(data) ? data : null;
  } catch { return null; }
}

export function setWatched(id, watched, storage = globalThis.localStorage) {
  const data = loadWatched(storage);
  if (!data) return false;
  if (watched) data[id] = new Date().toISOString(); else delete data[id];
  try { storage.setItem(KEY, JSON.stringify(data)); return true; } catch { return false; }
}
