import { useSyncExternalStore } from 'react';

const FAV_KEY = 'wildlife-index:favourites';
const RECENT_KEY = 'wildlife-index:recent';
const RANDOM_KEY = 'wildlife-index:random-history';
const RECENT_LIMIT = 12;

function read(key: string): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(v) ? v.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}
function write(key: string, value: string[]) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable: keep in-memory state only */
  }
}

function createStore(key: string) {
  let state = read(key);
  const listeners = new Set<() => void>();
  const emit = () => listeners.forEach((l) => l());
  window.addEventListener('storage', (e) => {
    if (e.key === key) {
      state = read(key);
      emit();
    }
  });
  return {
    get: () => state,
    set(next: string[]) {
      state = next;
      write(key, next);
      emit();
    },
    subscribe(l: () => void) {
      listeners.add(l);
      return () => listeners.delete(l);
    },
  };
}

const favStore = createStore(FAV_KEY);
const recentStore = createStore(RECENT_KEY);

export function useFavourites() {
  const ids = useSyncExternalStore(favStore.subscribe, favStore.get);
  return {
    ids,
    has: (id: string) => ids.includes(id),
    toggle: (id: string) =>
      favStore.set(ids.includes(id) ? ids.filter((x) => x !== id) : [id, ...ids]),
    clear: () => favStore.set([]),
  };
}

export function useRecent() {
  const ids = useSyncExternalStore(recentStore.subscribe, recentStore.get);
  return { ids, clear: () => recentStore.set([]) };
}

export function pushRecent(id: string) {
  const cur = recentStore.get();
  if (cur[0] === id) return;
  recentStore.set([id, ...cur.filter((x) => x !== id)].slice(0, RECENT_LIMIT));
}

/** Random pick that avoids repeating any of the last N picks (persisted). */
export function pickRandomId(all: string[], avoid = 50): string {
  const history = read(RANDOM_KEY);
  const window = Math.min(avoid, Math.max(0, all.length - 1));
  const recent = new Set(history.slice(0, window));
  const pool = all.filter((id) => !recent.has(id));
  const list = pool.length ? pool : all;
  const id = list[Math.floor(Math.random() * list.length)];
  write(RANDOM_KEY, [id, ...history.filter((x) => x !== id)].slice(0, 200));
  return id;
}
