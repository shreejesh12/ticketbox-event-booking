const STORAGE_KEY = 'ticketbox.saved-events';

function readIds(): number[] {
  const raw = window.localStorage.getItem(STORAGE_KEY) ?? '';
  return raw
    .split(',')
    .map((value) => Number(value))
    .filter((value) => Number.isInteger(value) && value > 0);
}

export function isEventSaved(eventId: number): boolean {
  return readIds().includes(eventId);
}

export function toggleSavedEvent(eventId: number): boolean {
  const ids = readIds();
  const saved = !ids.includes(eventId);
  const next = saved ? [...ids, eventId] : ids.filter((id) => id !== eventId);
  window.localStorage.setItem(STORAGE_KEY, next.join(','));
  return saved;
}

export function savedEventIds(): number[] {
  return readIds();
}
