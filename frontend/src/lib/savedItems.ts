import { useEffect, useState } from 'react';
import type { Event, Movie } from './api';

export type SavedItem =
  | { type: 'movie'; id: number; item: Movie }
  | { type: 'event'; id: number; item: Event };

const KEY = 'ticketbox.saved-items.v1';
const CHANGE = 'ticketbox:saved-items-change';

function read(): SavedItem[] {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return [];
    const data: unknown = JSON.parse(raw);
    if (!Array.isArray(data)) return [];
    return data.filter((entry): entry is SavedItem =>
      entry && (entry.type === 'movie' || entry.type === 'event') && Number.isInteger(entry.id) && entry.id > 0 && entry.item && typeof entry.item === 'object',
    );
  } catch {
    return [];
  }
}

function write(items: SavedItem[]): void {
  window.localStorage.setItem(KEY, JSON.stringify(items));
  window.dispatchEvent(new Event(CHANGE));
}

export function getSavedItems(): SavedItem[] { return read(); }
export function isSaved(type: SavedItem['type'], id: number): boolean { return read().some((entry) => entry.type === type && entry.id === id); }
export function toggleSaved(item: Movie | Event, type: SavedItem['type']): boolean {
  const items = read();
  const id = item.id;
  const exists = items.some((entry) => entry.type === type && entry.id === id);
  write(exists ? items.filter((entry) => entry.type !== type || entry.id !== id) : [...items, { type, id, item } as SavedItem]);
  return !exists;
}
export function removeSaved(type: SavedItem['type'], id: number): void { write(read().filter((entry) => entry.type !== type || entry.id !== id)); }

export function useSavedItems(): SavedItem[] {
  const [items, setItems] = useState<SavedItem[]>(read);
  useEffect(() => {
    const refresh = () => setItems(read());
    window.addEventListener(CHANGE, refresh);
    window.addEventListener('storage', refresh);
    return () => { window.removeEventListener(CHANGE, refresh); window.removeEventListener('storage', refresh); };
  }, []);
  return items;
}

export function useIsSaved(type: SavedItem['type'], id: number): boolean {
  return useSavedItems().some((entry) => entry.type === type && entry.id === id);
}
