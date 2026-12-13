import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import AccountNavigation from '../components/AccountNavigation';
import CategoryBadge from '../components/CategoryBadge';
import EventArtwork from '../components/EventArtwork';
import { useToast } from '../components/Toast';
import { api, type Booking } from '../lib/api';
import { formatDateTime, formatPrice, hasStarted } from '../lib/format';

type BookingTab = 'upcoming' | 'past';

export default function MyBookingsPage() {
  const { showToast } = useToast();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [cancellingId, setCancellingId] = useState<number | null>(null);
  const [tab, setTab] = useState<BookingTab>('upcoming');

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

  useEffect(() => { void load(); }, [load]);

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

  const upcoming = useMemo(
    () => bookings.filter((booking) => booking.status === 'confirmed' && !hasStarted(booking.event.startsAt)),
    [bookings],
  );
  const past = useMemo(() => bookings.filter((booking) => !upcoming.includes(booking)), [bookings, upcoming]);
  const visible = tab === 'upcoming' ? upcoming : past;

  return (
<<<<<<< HEAD
    <div className="account-layout mx-auto grid max-w-6xl gap-6 lg:grid-cols-[15rem_minmax(0,1fr)]">
      <aside className="space-y-4">
        <div className="card">
          <p className="eyebrow text-ink-700 dark:text-ink-300">MY ACCOUNT</p>
=======
    <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[15rem_minmax(0,1fr)]">
      <aside className="space-y-4">
        <div className="card">
          <p className="eyebrow text-brand-600 dark:text-brand-300">MY ACCOUNT</p>
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
          <p className="mt-2 font-semibold">Your tickets, all in one place</p>
        </div>
        <AccountNavigation />
      </aside>
      <section className="space-y-5">
        <header className="card">
<<<<<<< HEAD
          <p className="eyebrow text-ink-700 dark:text-ink-300">YOUR TICKETS</p>
=======
          <p className="eyebrow text-brand-600 dark:text-brand-300">YOUR TICKETS</p>
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
          <h1 className="mt-1 font-display text-3xl">My bookings</h1>
          <p className="mt-2 text-sm text-ink-500 dark:text-ink-300">View upcoming plans and tickets from past events.</p>
          <div role="tablist" aria-label="Booking history" className="mt-5 flex gap-2">
            {(['upcoming', 'past'] as const).map((item) => (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={tab === item}
                onClick={() => setTab(item)}
                className={`rounded-full px-4 py-2 text-sm font-semibold capitalize ${
<<<<<<< HEAD
                  tab === item ? 'bg-brand-500 text-ink-950 dark:text-ink-950' : 'bg-ink-100 text-ink-600 dark:bg-ink-700 dark:text-ink-200'
=======
                  tab === item ? 'bg-brand-400 text-ink-950' : 'bg-ink-100 text-ink-600 dark:bg-ink-700 dark:text-ink-200'
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
                }`}
              >
                {item} <span className="ml-1 opacity-70">({item === 'upcoming' ? upcoming.length : past.length})</span>
              </button>
            ))}
          </div>
        </header>

        {error ? <p role="alert" className="card text-danger-500 dark:text-danger-300">{error}</p> : null}
        {loading ? (
          <div className="space-y-3">{[0, 1, 2].map((key) => <div key={key} className="h-28 animate-pulse rounded-2xl bg-ink-100 dark:bg-ink-800" />)}</div>
        ) : !error && !visible.length ? (
          <div className="card text-center">
            <p className="font-display text-xl">{tab === 'upcoming' ? 'No upcoming bookings' : 'No past bookings yet'}</p>
            <p className="mt-2 text-sm text-ink-500 dark:text-ink-300">Your tickets will appear here after you book an event.</p>
            <Link to="/events" className="btn-primary mt-5">Explore events</Link>
          </div>
        ) : (
          <ul className="space-y-4">
            {visible.map((booking) => {
              const cancellable = booking.status === 'confirmed' && !hasStarted(booking.event.startsAt);
              return (
                <li key={booking.id} className="ticket-frame flex flex-col overflow-hidden rounded-2xl sm:flex-row">
                  <EventArtwork category={booking.event.category} title={booking.event.name} className="h-40 shrink-0 sm:h-auto sm:w-44" />
                  <div className="min-w-0 flex-1 p-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-display text-xl">{booking.event.name}</h2>
                      <CategoryBadge category={booking.event.category} />
                      <span className={`ticket-stamp ${booking.status === 'confirmed' ? 'border-success-500 text-success-500' : 'border-danger-500 text-danger-500'}`}>
                        {booking.status === 'confirmed' ? hasStarted(booking.event.startsAt) ? 'Attended' : 'Confirmed' : 'Cancelled'}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-ink-500 dark:text-ink-300">{booking.event.venue} · {formatDateTime(booking.event.startsAt)}</p>
                    <p className="mt-1 text-xs text-ink-400">
                      {booking.seats.length ? `Seats ${booking.seats.join(', ')}` : `${booking.tickets} ticket${booking.tickets === 1 ? '' : 's'}`}
                      {' · '}Booked {formatDateTime(booking.bookedAt)}
                    </p>
                  </div>
                  <div className="ticket-perforation ticket-perforation-side flex flex-wrap items-center gap-3 bg-ink-100/45 p-5 dark:bg-ink-900/45 sm:min-w-[12rem] sm:flex-col sm:items-start sm:justify-center">
                    <span className="font-display text-xl">{formatPrice(booking.totalPrice)}</span>
                    {booking.status === 'confirmed' ? <Link className="btn-outline px-4 py-2" to={`/bookings/${booking.id}`}>View ticket</Link> : null}
                    {cancellable ? (
                      <button type="button" onClick={() => void cancel(booking)} disabled={cancellingId === booking.id} className="btn border border-danger-500/30 text-danger-500 hover:bg-danger-500/10 dark:text-danger-300">
                        {cancellingId === booking.id ? 'Cancelling…' : 'Cancel'}
                      </button>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
