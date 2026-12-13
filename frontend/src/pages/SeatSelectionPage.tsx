import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api, type Event } from '../lib/api';
import { formatDateTime, formatPrice, hasStarted } from '../lib/format';
import { usesSeatSelection } from '../lib/bookingModes';

const rows = 'ABCDEFGHIJ'.split('');
const columns = Array.from({ length: 12 }, (_, index) => index + 1);

export default function SeatSelectionPage() {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState<Event | null>(null);
  const [takenSeats, setTakenSeats] = useState<string[]>([]);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);
    void Promise.all([
      api.getEvent(Number(eventId), controller.signal),
      api.eventSeats(Number(eventId), controller.signal),
    ])
      .then(([eventResponse, seatResponse]) => {
        if (controller.signal.aborted) return;
        setEvent(eventResponse.event);
        setTakenSeats(seatResponse.seats);
        setSelectedSeats([]);
      })
      .catch((caught: unknown) => {
        if (!controller.signal.aborted) setError(caught instanceof Error ? caught.message : 'Could not load the seat map');
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [eventId]);

  const selectedTotal = useMemo(() => (event ? event.price * selectedSeats.length : 0), [event, selectedSeats.length]);

  function toggleSeat(seat: string) {
    setSelectedSeats((current) => {
      if (current.includes(seat)) return current.filter((value) => value !== seat);
      if (!event || current.length >= event.seatsAvailable) return current;
      return [...current, seat];
    });
  }

  function continueToCheckout() {
    if (!selectedSeats.length || !event) return;
    const query = new URLSearchParams({ seats: selectedSeats.join(',') });
    navigate(`/book/${event.id}/checkout?${query.toString()}`);
  }

  if (loading) return <p className="card mx-auto max-w-5xl" role="status">Loading seat map…</p>;
  if (error) return <p className="card mx-auto max-w-5xl" role="alert">{error}</p>;
  if (!event) return <p className="card mx-auto max-w-5xl" role="alert">Event not found.</p>;
  if (!usesSeatSelection(event.category)) {
    return <p className="card mx-auto max-w-5xl">This event uses ticket quantities, not assigned seats. <Link className="underline" to={`/book/${event.id}/tickets`}>Choose tickets</Link>.</p>;
  }

  const bookingClosed = hasStarted(event.startsAt) || event.seatsAvailable === 0;

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <Link to={`/events/${event.id}`} className="btn-ghost">← Back to event</Link>
      <header>
<<<<<<< HEAD
        <p className="eyebrow text-ink-700 dark:text-ink-300">STEP 1 OF 2 · SELECT SEATS</p>
=======
        <p className="eyebrow text-brand-600 dark:text-brand-300">STEP 1 OF 2 · SELECT SEATS</p>
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
        <h1 className="mt-1 font-display text-3xl tracking-tight sm:text-4xl">{event.name}</h1>
        <p className="mt-2 text-sm text-ink-500 dark:text-ink-300">{event.venue} · {formatDateTime(event.startsAt)}</p>
      </header>

      {bookingClosed ? (
        <p className="card text-center">This event is no longer available to book.</p>
      ) : (
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <section className="surface min-w-0 p-4 sm:p-7">
<<<<<<< HEAD
            <div className="mx-auto mb-8 max-w-2xl rounded-t-[50%] border-t-4 border-ink-500/70 pt-3 text-center text-xs font-semibold uppercase tracking-[0.3em] text-ink-400">
=======
            <div className="mx-auto mb-8 max-w-2xl rounded-t-[50%] border-t-4 border-brand-300/70 pt-3 text-center text-xs font-semibold uppercase tracking-[0.3em] text-ink-400">
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
              Stage / Screen
            </div>
            <div className="overflow-x-auto pb-2">
              <div className="mx-auto w-fit space-y-2">
                {rows.map((row) => (
                  <div key={row} className="flex items-center gap-2">
                    <span className="w-5 text-center text-xs font-semibold text-ink-400">{row}</span>
                    <div className="grid grid-cols-12 gap-1.5 sm:gap-2">
                      {columns.map((column) => {
                        const seat = `${row}${column}`;
                        const taken = takenSeats.includes(seat);
                        const selected = selectedSeats.includes(seat);
                        const limitReached = selectedSeats.length >= event.seatsAvailable;
                        return (
                          <button
                            key={seat}
                            type="button"
                            aria-label={`${seat}${taken ? ', taken' : selected ? ', selected' : ', available'}`}
                            aria-pressed={selected}
                            disabled={taken || (limitReached && !selected)}
                            onClick={() => toggleSeat(seat)}
                            className={`grid h-7 w-7 place-items-center rounded-t-lg rounded-b-md border text-[9px] font-semibold transition sm:h-8 sm:w-8 ${
                              taken
                                ? 'cursor-not-allowed border-ink-200 bg-ink-100 text-ink-400 dark:border-ink-700 dark:bg-ink-700 dark:text-ink-500'
                                : selected
<<<<<<< HEAD
                                  ? 'border-brand-500 bg-ink-500 text-ink-950 shadow-btn'
                                  : 'border-ink-300 bg-ink-100 text-ink-800 hover:border-brand-500 hover:bg-ink-200 dark:border-ink-600 dark:bg-ink-800 dark:text-ink-100 dark:hover:border-brand-400'
=======
                                  ? 'border-brand-500 bg-brand-400 text-ink-950 shadow-btn'
                                  : 'border-brand-200 bg-brand-50 text-brand-800 hover:border-brand-500 hover:bg-brand-200 dark:border-ink-600 dark:bg-ink-800 dark:text-ink-100 dark:hover:border-brand-400'
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
                            }`}
                          >
                            {column}
                          </button>
                        );
                      })}
                    </div>
                    <span className="w-5 text-center text-xs font-semibold text-ink-400">{row}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-6 flex flex-wrap justify-center gap-5 border-t border-ink-200 pt-4 text-xs text-ink-500 dark:border-ink-700 dark:text-ink-300">
<<<<<<< HEAD
              <span className="inline-flex items-center gap-2"><i className="h-3 w-3 rounded-sm border border-ink-300 bg-ink-100 dark:border-ink-600 dark:bg-ink-800" />Available</span>
              <span className="inline-flex items-center gap-2"><i className="h-3 w-3 rounded-sm bg-ink-500" />Selected</span>
=======
              <span className="inline-flex items-center gap-2"><i className="h-3 w-3 rounded-sm border border-brand-200 bg-brand-50 dark:border-ink-600 dark:bg-ink-800" />Available</span>
              <span className="inline-flex items-center gap-2"><i className="h-3 w-3 rounded-sm bg-brand-400" />Selected</span>
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
              <span className="inline-flex items-center gap-2"><i className="h-3 w-3 rounded-sm bg-ink-200 dark:bg-ink-700" />Taken</span>
            </div>
          </section>

          <aside className="card space-y-5 lg:sticky lg:top-24">
            <div>
<<<<<<< HEAD
              <p className="eyebrow text-ink-700 dark:text-ink-300">Your selection</p>
=======
              <p className="eyebrow text-brand-600 dark:text-brand-300">Your selection</p>
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
              <p className="mt-2 text-sm text-ink-500 dark:text-ink-300">
                {event.seatsAvailable} seats currently available
              </p>
            </div>
            <div className="min-h-16 rounded-xl bg-ink-50 p-4 dark:bg-ink-900">
              <p className="text-xs font-semibold uppercase tracking-wide text-ink-400">Seats</p>
              <p className="mt-2 text-sm font-semibold">{selectedSeats.length ? selectedSeats.join(', ') : 'Choose seats from the map'}</p>
            </div>
            <div className="flex items-end justify-between border-t border-ink-200 pt-4 dark:border-ink-700">
              <span className="text-sm text-ink-500 dark:text-ink-300">Total</span>
              <span className="font-display text-2xl">{formatPrice(selectedTotal)}</span>
            </div>
            <button type="button" className="btn-primary w-full" disabled={!selectedSeats.length} onClick={continueToCheckout}>
              Continue to checkout
            </button>
            <p className="text-center text-xs leading-5 text-ink-400">
              This is a simulated seat map. Your choice is held only in this demo app; check the official listing for venue availability.
            </p>
            {event.externalUrl ? (
<<<<<<< HEAD
              <a className="block text-center text-xs font-semibold text-ink-800 underline" href={event.externalUrl} target="_blank" rel="noreferrer">
=======
              <a className="block text-center text-xs font-semibold text-brand-700 underline" href={event.externalUrl} target="_blank" rel="noreferrer">
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
                Open official Ticketmaster listing
              </a>
            ) : null}
          </aside>
        </div>
      )}
    </div>
  );
}
