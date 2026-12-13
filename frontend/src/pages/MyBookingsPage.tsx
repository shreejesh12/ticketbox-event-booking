import { useCallback, useEffect, useState } from 'react';
import CategoryBadge from '../components/CategoryBadge';
import EventArtwork from '../components/EventArtwork';
import { useToast } from '../components/Toast';
import { api, type Booking } from '../lib/api';
import { formatDateTime, formatPrice, hasStarted } from '../lib/format';

export default function MyBookingsPage() {
  const { showToast } = useToast();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [cancellingId, setCancellingId] = useState<number | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await api.myBookings();
      setBookings(response.bookings);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not load your bookings');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function cancel(booking: Booking) {
    setCancellingId(booking.id);

    try {
      await api.cancelBooking(booking.id);
      showToast(`Cancelled your booking for ${booking.event.name}`, 'info');
      await load();
    } catch (caught) {
      showToast(caught instanceof Error ? caught.message : 'Could not cancel that booking', 'error');
    } finally {
      setCancellingId(null);
    }
  }

  const active = bookings.filter((booking) => booking.status === 'confirmed');

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <p className="eyebrow text-brand-600 dark:text-brand-300">Your tickets</p>
        <h1 className="mt-1.5 font-display text-[1.75rem] leading-tight tracking-tight">My bookings</h1>
        <p className="mt-1 text-sm text-ink-500 dark:text-ink-300">
          {active.length === 0
            ? 'Nothing booked yet.'
            : `${active.length} upcoming booking${active.length === 1 ? '' : 's'}.`}
        </p>
      </div>

      {error ? (
        <p className="rounded-xl bg-danger-500/10 px-4 py-3 text-sm font-medium text-danger-500 ring-1 ring-danger-500/20 dark:text-danger-300">
          {error}
        </p>
      ) : null}

      {loading ? (
        <div className="space-y-3">
          {[0, 1, 2].map((key) => (
            <div key={key} className="h-28 animate-pulse rounded-2xl bg-ink-100 dark:bg-ink-800" />
          ))}
        </div>
      ) : bookings.length === 0 ? (
        <div className="card text-center">
          <h2 className="font-display text-lg tracking-tight">No bookings yet</h2>
          <p className="mt-1 text-sm text-ink-500 dark:text-ink-300">
            When you book something it shows up here with its tickets and total.
          </p>
        </div>
      ) : (
        <ul className="space-y-3">
          {bookings.map((booking) => {
            const cancellable = booking.status === 'confirmed' && !hasStarted(booking.event.startsAt);

            return (
              <li
                key={booking.id}
                className="ticket-frame flex flex-col overflow-hidden rounded-2xl sm:flex-row"
              >
                <EventArtwork
                  category={booking.event.category}
                  title={booking.event.name}
                  className="h-40 shrink-0 sm:h-auto sm:w-44"
                />
                <div className="min-w-0 flex-1 p-5 sm:p-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-display text-[1.3rem] font-semibold tracking-tight">{booking.event.name}</h2>
                    <CategoryBadge category={booking.event.category} />
                    <span
                      className={`ticket-stamp ${
                        booking.status === 'confirmed'
                          ? 'border-success-500 text-success-500 dark:text-ink-100'
                          : 'border-danger-500 text-danger-500 dark:text-danger-300'
                      }`}
                    >
                      {booking.status === 'confirmed' ? 'Confirmed' : 'Cancelled'}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-ink-500 dark:text-ink-300">
                    {booking.event.venue} · {formatDateTime(booking.event.startsAt)}
                  </p>
                  <p className="mt-1 text-xs text-ink-400">
                    {booking.tickets} ticket{booking.tickets === 1 ? '' : 's'} · booked {formatDateTime(booking.bookedAt)}
                  </p>
                </div>

                <div className="ticket-perforation ticket-perforation-side flex flex-wrap items-center gap-4 bg-ink-100/45 p-5 dark:bg-ink-900/45 sm:min-w-[12rem] sm:flex-col sm:items-start sm:justify-center sm:p-6">
                  <span className="font-display text-[1.2rem] leading-none tracking-tight">
                    {formatPrice(booking.totalPrice)}
                  </span>
                  <button
                    type="button"
                    onClick={() => void cancel(booking)}
                    disabled={!cancellable || cancellingId === booking.id}
                    className={
                      cancellable
                        ? 'btn border border-danger-500/30 text-danger-500 hover:-translate-y-px hover:bg-danger-500/10 active:translate-y-0 active:scale-[0.985] dark:text-danger-300 dark:hover:bg-danger-500/15'
                        : 'btn cursor-not-allowed bg-ink-100 text-ink-400 dark:bg-ink-700 dark:text-ink-400'
                    }
                  >
                    {cancellingId === booking.id
                      ? 'Cancelling…'
                      : booking.status === 'cancelled'
                        ? 'Cancelled'
                        : hasStarted(booking.event.startsAt)
                          ? 'Started'
                          : 'Cancel'}
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
