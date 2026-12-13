import { useEffect, useState } from 'react';
import Dialog from './Dialog';
import EventArtwork from './EventArtwork';
import { api, type Event } from '../lib/api';
import { formatDateTime, formatPrice } from '../lib/format';

interface BookingDialogProps {
  event: Event | null;
  onClose: () => void;
  onBooked: (message: string) => void;
}

export default function BookingDialog({ event, onClose, onBooked }: BookingDialogProps) {
  const [tickets, setTickets] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setTickets(1);
    setError(null);
  }, [event]);

  if (!event) return null;

  const max = Math.max(1, event.seatsAvailable);
  const total = Math.round(event.price * tickets * 100) / 100;

  async function confirm() {
    if (!event) return;
    setSaving(true);
    setError(null);

    try {
      await api.book(event.id, tickets);
      onBooked(`Booked ${tickets} ticket${tickets === 1 ? '' : 's'} for ${event.name}`);
      onClose();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not book those tickets');
    } finally {
      setSaving(false);
    }
  }

  return (
    <Dialog
      open
      title="Book tickets"
      description={event.name}
      onClose={onClose}
      footer={
        <>
          <button type="button" className="btn-ghost" onClick={onClose} disabled={saving}>
            Cancel
          </button>
          <button type="button" className="btn-primary" onClick={confirm} disabled={saving}>
            {saving ? 'Booking…' : `Confirm · ${formatPrice(total)}`}
          </button>
        </>
      }
    >
      <EventArtwork category={event.category} title={event.name} className="h-36 rounded-xl sm:h-44" />
      <div className="rounded-xl bg-ink-100/55 p-4 text-sm dark:bg-ink-900/40">
        <p className="text-ink-600 dark:text-ink-300">{event.venue}</p>
        <p className="mt-1 text-ink-500 dark:text-ink-400">{formatDateTime(event.startsAt)}</p>
      </div>

      <div>
        <p className="eyebrow mb-2 text-ink-500 dark:text-ink-300">Number of tickets</p>
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Remove one ticket"
            className="h-10 w-10 rounded-xl bg-white text-lg font-semibold text-ink-700 ring-1 ring-ink-200 transition duration-150 hover:-translate-y-px hover:bg-ink-50 active:translate-y-0 active:scale-95 disabled:opacity-40 disabled:hover:translate-y-0 dark:bg-ink-900/40 dark:text-ink-100 dark:ring-ink-700 dark:hover:bg-ink-700"
            onClick={() => setTickets((current) => Math.max(1, current - 1))}
            disabled={tickets <= 1}
          >
            −
          </button>
          <input
            type="number"
            min={1}
            max={max}
            value={tickets}
            onChange={(input) => {
              const next = Number(input.target.value);
              setTickets(Number.isFinite(next) ? Math.min(max, Math.max(1, Math.trunc(next))) : 1);
            }}
            className="input w-20 text-center"
            aria-label="Tickets"
          />
          <button
            type="button"
            aria-label="Add one ticket"
            className="h-10 w-10 rounded-xl bg-white text-lg font-semibold text-ink-700 ring-1 ring-ink-200 transition duration-150 hover:-translate-y-px hover:bg-ink-50 active:translate-y-0 active:scale-95 disabled:opacity-40 disabled:hover:translate-y-0 dark:bg-ink-900/40 dark:text-ink-100 dark:ring-ink-700 dark:hover:bg-ink-700"
            onClick={() => setTickets((current) => Math.min(max, current + 1))}
            disabled={tickets >= max}
          >
            +
          </button>
          <span className="text-xs text-ink-500 dark:text-ink-300">{event.seatsAvailable} available</span>
        </div>
      </div>

      <div className="ticket-perforation booking-perforation flex items-center justify-between rounded-b-xl bg-ink-100/55 px-4 py-4 text-sm dark:bg-ink-900/45">
        <span className="text-ink-600 dark:text-ink-300">
          {formatPrice(event.price)} × {tickets}
        </span>
        <span className="font-display text-2xl font-semibold">{formatPrice(total)}</span>
      </div>

      {error ? (
        <p className="rounded-xl bg-danger-500/10 px-4 py-3 text-sm font-medium text-danger-500">{error}</p>
      ) : null}
    </Dialog>
  );
}
