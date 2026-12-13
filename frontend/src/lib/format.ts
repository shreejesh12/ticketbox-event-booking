const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

const dayFormat = new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short' });
const weekdayFormat = new Intl.DateTimeFormat('en-IN', { weekday: 'short' });
const timeFormat = new Intl.DateTimeFormat('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true });
const fullFormat = new Intl.DateTimeFormat('en-IN', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
  hour12: true,
});

export function formatPrice(value: number): string {
  return value === 0 ? 'Free' : currency.format(value);
}

export function formatDay(value: string): string {
  return dayFormat.format(new Date(value));
}

export function formatWeekday(value: string): string {
  return weekdayFormat.format(new Date(value));
}

export function formatTime(value: string): string {
  return timeFormat.format(new Date(value));
}

export function formatDateTime(value: string): string {
  return fullFormat.format(new Date(value));
}

export function hasStarted(value: string): boolean {
  return new Date(value).getTime() <= Date.now();
}

export function relativeDays(value: string): string {
  const days = Math.round((new Date(value).getTime() - Date.now()) / (24 * 60 * 60 * 1000));

  if (days <= 0) return 'Today';
  if (days === 1) return 'Tomorrow';
  if (days < 7) return `In ${days} days`;
  if (days < 14) return 'Next week';
  return `In ${Math.round(days / 7)} weeks`;
}

export function initials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

/** yyyy-mm-dd for <input type="date"> from an ISO timestamp. */
export function toDateInput(value: string): string {
  const date = new Date(value);
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60 * 1000).toISOString().slice(0, 10);
}

/** yyyy-mm-ddThh:mm for <input type="datetime-local"> from an ISO timestamp. */
export function toDateTimeInput(value: string): string {
  const date = new Date(value);
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60 * 1000).toISOString().slice(0, 16);
}
