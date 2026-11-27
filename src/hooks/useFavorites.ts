import { useSyncExternalStore } from 'react';

// Favoris du visiteur, mémorisés dans ce navigateur uniquement (aucun compte, aucun serveur).
const KEY = 'ck-favorites';
const listeners = new Set<() => void>();

const read = (): string[] => {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
};

let snapshot = read();

const write = (ids: string[]) => {
  snapshot = ids;
  try {
    localStorage.setItem(KEY, JSON.stringify(ids));
  } catch {
    /* navigation privée : les favoris restent en mémoire pour cette visite */
  }
  listeners.forEach((l) => l());
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const useFavorites = () => {
  const ids = useSyncExternalStore(subscribe, () => snapshot, () => snapshot);
  const isFavorite = (id: string) => ids.includes(id);
  const toggle = (id: string) => write(isFavorite(id) ? ids.filter((x) => x !== id) : [...ids, id]);
  return { ids, isFavorite, toggle };
};
