import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import EventArtwork from '../components/EventArtwork';
import { api, type Event } from '../lib/api';
import { formatDateTime, formatPrice } from '../lib/format';
import { usesSeatSelection } from '../lib/bookingModes';

const paymentOptions = [
  { value: 'demo_card', label: 'Demo card', description: 'Simulated card checkout; no card details requested.' },
  { value: 'demo_upi', label: 'Demo UPI', description: 'Simulated UPI choice; no payment app is opened.' },
  { value: 'demo_at_venue', label: 'Pay at venue (demo)', description: 'A demo selection only; no real reservation is sent.' },
] as const;
<<<<<<< HEAD
const seatRows = 'ABCDEFGHIJ'.split('');
const seatColumns = Array.from({ length: 12 }, (_, index) => index + 1);
=======
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3

export default function CheckoutPage() {
  const { eventId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
<<<<<<< HEAD
  const initialSeats = useMemo(() => (searchParams.get('seats') ?? '').split(',').filter(Boolean), [searchParams]);
  const [seats, setSeats] = useState(initialSeats);
  const requestedTickets = Number(searchParams.get('tickets'));
  const ticketCount = seats.length || (Number.isInteger(requestedTickets) && requestedTickets > 0 ? requestedTickets : 0);
  const [event, setEvent] = useState<Event | null>(null);
  const [takenSeats, setTakenSeats] = useState<string[]>([]);
=======
  const seats = useMemo(() => (searchParams.get('seats') ?? '').split(',').filter(Boolean), [searchParams]);
  const requestedTickets = Number(searchParams.get('tickets'));
  const ticketCount = seats.length || (Number.isInteger(requestedTickets) && requestedTickets > 0 ? requestedTickets : 0);
  const [event, setEvent] = useState<Event | null>(null);
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
  const [paymentMethod, setPaymentMethod] = useState<string>('demo_card');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
<<<<<<< HEAD
    void Promise.all([
      api.getEvent(Number(eventId), controller.signal),
      api.eventSeats(Number(eventId), controller.signal),
    ])
      .then(([eventResult, seatResult]) => {
        if (controller.signal.aborted) return;
        setEvent(eventResult.event);
        setTakenSeats(seatResult.seats);
=======
    void api.getEvent(Number(eventId), controller.signal)
      .then(({ event: result }) => {
        if (!controller.signal.aborted) setEvent(result);
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
      })
      .catch((caught: unknown) => {
        if (!controller.signal.aborted) setError(caught instanceof Error ? caught.message : 'Could not load checkout');
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [eventId]);

  async function confirmBooking() {
    if (!event || !ticketCount || submitting) return;
    setSubmitting(true);
    setError(null);
    try {
      const { booking } = await api.book(event.id, ticketCount, seats.length ? seats : undefined, paymentMethod);
      navigate(`/bookings/${booking.id}`, { replace: true });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not confirm your booking');
    } finally {
      setSubmitting(false);
    }
  }

<<<<<<< HEAD
  function toggleSeat(seat: string) {
    setSeats((current) => current.includes(seat)
      ? current.filter((value) => value !== seat)
      : [...current, seat].sort((a, b) => a.localeCompare(b, undefined, { numeric: true })));
  }

  const validSeats = seats.every((seat) => /^[A-J](?:[1-9]|1[0-2])$/.test(seat))
    && new Set(seats).size === seats.length;

=======
  const validSeats = seats.length > 0
    && seats.every((seat) => /^[A-J](?:[1-9]|1[0-2])$/.test(seat))
    && new Set(seats).size === seats.length;

  if (!ticketCount || (seats.length > 0 && !validSeats)) {
    return <p className="card mx-auto max-w-3xl">No valid tickets were selected. <Link className="underline" to={`/book/${eventId}/tickets`}>Choose tickets</Link>.</p>;
  }
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
  if (loading) return <p className="card mx-auto max-w-3xl" role="status">Loading checkout…</p>;
  if (error && !event) return <p className="card mx-auto max-w-3xl" role="alert">{error}</p>;
  if (!event) return <p className="card mx-auto max-w-3xl" role="alert">Event not found.</p>;

  const seated = usesSeatSelection(event.category);
<<<<<<< HEAD
  if (!validSeats || (!seated && !ticketCount)) {
    return <p className="card mx-auto max-w-3xl">No valid tickets were selected. <Link className="underline" to={`/book/${eventId}/${seated ? 'seats' : 'tickets'}`}>Choose {seated ? 'seats' : 'tickets'}</Link>.</p>;
=======
  if (seated && !seats.length) {
    return <p className="card mx-auto max-w-3xl">Choose assigned seats before checkout. <Link className="underline" to={`/book/${eventId}/seats`}>Choose seats</Link>.</p>;
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
  }
  if (!seated && seats.length) {
    return <p className="card mx-auto max-w-3xl">This event uses ticket quantities. <Link className="underline" to={`/book/${eventId}/tickets`}>Choose tickets</Link>.</p>;
  }

  const total = event.price * ticketCount;
  const selectionLabel = seats.length ? seats.join(', ') : `${ticketCount} ${ticketCount === 1 ? 'ticket' : 'tickets'}`;
<<<<<<< HEAD
  const seatLimit = Math.min(10, event.seatsAvailable);
=======
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <Link to={`/book/${event.id}/${seated ? 'seats' : 'tickets'}`} className="btn-ghost">← Change {seated ? 'seats' : 'quantity'}</Link>
      <header>
<<<<<<< HEAD
        <p className="eyebrow text-ink-800 dark:text-ink-300">FINAL STEP · REVIEW</p>
        <h1 className="mt-1 font-display text-3xl sm:text-4xl">Confirm your booking</h1>
      </header>
      {error ? <p role="alert" className="rounded-xl bg-danger-500/10 px-4 py-3 text-sm text-danger-500">{error}</p> : null}
      {seated ? (
        <section className="card space-y-5" aria-labelledby="checkout-seat-heading">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 id="checkout-seat-heading" className="font-display text-2xl">Choose your seats</h2>
            </div>
            <p className="rounded-full border border-brand-500/50 bg-brand-500/10 px-3 py-1.5 text-sm font-semibold text-brand-700 dark:text-brand-200" aria-live="polite">
              {seats.length} {seats.length === 1 ? 'seat' : 'seats'} · {formatPrice(total)}
            </p>
          </div>
          <div className="overflow-x-auto rounded-xl border border-ink-200 bg-ink-50 p-3 dark:border-ink-700 dark:bg-black sm:p-5">
            <div className="mx-auto mb-5 max-w-2xl rounded-t-[50%] border-t-4 border-ink-400 pt-2 text-center text-[11px] font-semibold uppercase tracking-[0.28em] text-ink-500 dark:border-ink-600 dark:text-ink-300">Screen</div>
            <div className="mx-auto w-fit space-y-1.5" role="group" aria-label="Select seats">
              {seatRows.map((row) => (
                <div key={row} className="flex items-center gap-1.5 sm:gap-2">
                  <span className="w-4 text-center text-[10px] font-semibold text-ink-500 dark:text-ink-400">{row}</span>
                  <div className="grid grid-cols-12 gap-1 sm:gap-1.5">
                    {seatColumns.map((column) => {
                      const seat = `${row}${column}`;
                      const taken = takenSeats.includes(seat) && !seats.includes(seat);
                      const selected = seats.includes(seat);
                      const atLimit = seats.length >= seatLimit;
                      return (
                        <button
                          key={seat}
                          type="button"
                          aria-label={`${seat}, ${taken ? 'taken' : selected ? 'selected' : 'available'}`}
                          aria-pressed={selected}
                          disabled={taken || (!selected && atLimit)}
                          onClick={() => toggleSeat(seat)}
                          className={`grid h-7 w-7 place-items-center rounded-t-md rounded-b-sm border text-[9px] font-semibold transition sm:h-8 sm:w-8 ${taken
                            ? 'cursor-not-allowed border-ink-700 bg-ink-800 text-ink-500 opacity-60'
                            : selected
                              ? 'border-brand-400 bg-brand-500 text-white shadow-[0_0_0_2px_rgba(249,115,22,.2)]'
                              : 'border-ink-400 bg-white text-ink-800 hover:border-brand-500 hover:bg-brand-50 dark:border-ink-600 dark:bg-ink-900 dark:text-ink-100 dark:hover:border-brand-400 dark:hover:bg-ink-800'}`}
                        >{column}</button>
                      );
                    })}
                  </div>
                  <span className="w-4 text-center text-[10px] font-semibold text-ink-500 dark:text-ink-400">{row}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2 border-t border-ink-200 pt-3 text-xs text-ink-600 dark:border-ink-700 dark:text-ink-300">
              <span className="inline-flex items-center gap-2"><i className="h-3 w-3 rounded-sm border border-ink-400 bg-white dark:border-ink-600 dark:bg-ink-900" />Available</span>
              <span className="inline-flex items-center gap-2"><i className="h-3 w-3 rounded-sm bg-brand-500" />Selected</span>
              <span className="inline-flex items-center gap-2"><i className="h-3 w-3 rounded-sm bg-ink-700" />Taken</span>
            </div>
          </div>
          <div className="grid gap-4 rounded-xl bg-ink-50 p-4 dark:bg-ink-900 sm:grid-cols-[1fr_auto] sm:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-ink-500 dark:text-ink-300">Buying {seats.length} {seats.length === 1 ? 'seat' : 'seats'}</p>
              <p className="mt-1 break-words text-sm font-semibold text-ink-900 dark:text-white" aria-live="polite">{selectionLabel}</p>
              <p className="mt-1 text-xs text-ink-500 dark:text-ink-300">{formatPrice(event.price)} per seat · up to {seatLimit} per booking</p>
            </div>
            <p className="font-display text-2xl text-ink-900 dark:text-white">{formatPrice(total)}</p>
          </div>
        </section>
      ) : null}
=======
        <p className="eyebrow text-brand-700">FINAL STEP · REVIEW</p>
        <h1 className="mt-1 font-display text-3xl sm:text-4xl">Confirm your booking</h1>
      </header>
      {error ? <p role="alert" className="rounded-xl bg-danger-500/10 px-4 py-3 text-sm text-danger-500">{error}</p> : null}
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
      <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_20rem]">
        <section className="ticket-frame overflow-hidden rounded-2xl">
          <EventArtwork category={event.category} title={event.name} imageUrl={event.imageUrl} className="h-48 sm:h-60" />
          <div className="space-y-4 p-5 sm:p-7">
            <div>
<<<<<<< HEAD
              <p className="eyebrow text-ink-800 dark:text-ink-300">Event</p>
              <h2 className="mt-1 font-display text-2xl">{event.name}</h2>
              <p className="mt-1 text-sm text-ink-500 dark:text-ink-300">{event.venue} · {formatDateTime(event.startsAt)}</p>
            </div>
            <div className="rounded-xl bg-ink-50 p-4 dark:bg-ink-900">
              <p className="eyebrow text-ink-500 dark:text-ink-300">{seated ? 'Selected seats' : 'Tickets'}</p>
              <p className="mt-2 break-words font-semibold text-ink-900 dark:text-white">{selectionLabel}</p>
            </div>
            {event.externalUrl ? (
              <a className="text-sm font-semibold text-ink-800 underline dark:text-ink-200" href={event.externalUrl} target="_blank" rel="noreferrer">
=======
              <p className="eyebrow text-brand-700">Event</p>
              <h2 className="mt-1 font-display text-2xl">{event.name}</h2>
              <p className="mt-1 text-sm text-ink-500">{event.venue} · {formatDateTime(event.startsAt)}</p>
            </div>
            <div className="rounded-xl bg-ink-50 p-4">
              <p className="eyebrow text-ink-400">{seated ? 'Selected seats' : 'Tickets'}</p>
              <p className="mt-2 font-semibold">{selectionLabel}</p>
            </div>
            {event.externalUrl ? (
              <a className="text-sm font-semibold text-brand-700 underline" href={event.externalUrl} target="_blank" rel="noreferrer">
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
                Review the official event listing
              </a>
            ) : null}
          </div>
        </section>
        <aside className="card h-fit space-y-5">
          <h2 className="font-display text-xl">Order summary</h2>
          <div className="flex justify-between gap-4 text-sm">
<<<<<<< HEAD
            <span className="text-ink-600 dark:text-ink-300">{ticketCount} × {formatPrice(event.price)}</span>
            <span>{formatPrice(total)}</span>
          </div>
          <div className="flex justify-between border-t border-ink-200 pt-4 font-semibold dark:border-ink-700">
            <span>Total</span><span className="font-display text-xl">{formatPrice(total)}</span>
          </div>
          <fieldset className="space-y-2">
            <legend className="eyebrow mb-2 text-ink-500 dark:text-ink-300">Demo payment option</legend>
            {paymentOptions.map((option) => {
              const selected = paymentMethod === option.value;
              return (
                <label key={option.value} className={`flex cursor-pointer gap-3 rounded-xl border p-3 text-ink-900 transition hover:border-brand-400 dark:text-white ${selected ? 'border-brand-500 bg-brand-500/10' : 'border-ink-200 bg-white dark:border-ink-700 dark:bg-ink-900'}`}>
                  <input
                    type="radio"
                    name="payment-method"
                    value={option.value}
                    checked={selected}
                    onChange={() => setPaymentMethod(option.value)}
                    className="mt-1 h-4 w-4 shrink-0 accent-brand-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
                  />
                  <span>
                    <span className="block text-sm font-semibold">{option.label}</span>
                    <span className="mt-0.5 block text-xs leading-4 text-ink-600 dark:text-ink-300">{option.description}</span>
                  </span>
                </label>
              );
            })}
          </fieldset>
          <div className="rounded-xl border border-ink-500/50 bg-ink-100 p-4 text-xs leading-5 text-ink-700 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-200">
            Demo only: no card details, payment credentials, or real money are collected. Booking inventory is simulated.
          </div>
          <button type="button" className="btn-primary w-full" disabled={submitting || !ticketCount} onClick={() => void confirmBooking()}>
            {submitting ? 'Confirming…' : seated && !ticketCount ? 'Choose seats to continue' : 'Confirm demo booking'}
=======
            <span className="text-ink-500">{ticketCount} × {formatPrice(event.price)}</span>
            <span>{formatPrice(total)}</span>
          </div>
          <div className="flex justify-between border-t border-ink-200 pt-4 font-semibold">
            <span>Total</span><span className="font-display text-xl">{formatPrice(total)}</span>
          </div>
          <fieldset className="space-y-2">
            <legend className="eyebrow mb-2 text-ink-500">Demo payment option</legend>
            {paymentOptions.map((option) => (
              <label key={option.value} className="flex cursor-pointer gap-3 rounded-xl border border-ink-200 p-3 transition hover:border-brand-400">
                <input
                  type="radio"
                  name="payment-method"
                  value={option.value}
                  checked={paymentMethod === option.value}
                  onChange={() => setPaymentMethod(option.value)}
                  className="mt-1 accent-brand-600"
                />
                <span>
                  <span className="block text-sm font-semibold">{option.label}</span>
                  <span className="mt-0.5 block text-xs leading-4 text-ink-500">{option.description}</span>
                </span>
              </label>
            ))}
          </fieldset>
          <div className="rounded-xl border border-brand-300/50 bg-brand-50 p-4 text-xs leading-5 text-ink-700">
            Demo only: no card details, payment credentials, or real money are collected. Booking inventory is simulated.
          </div>
          <button type="button" className="btn-primary w-full" disabled={submitting} onClick={() => void confirmBooking()}>
            {submitting ? 'Confirming…' : 'Confirm demo booking'}
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
          </button>
        </aside>
      </div>
    </div>
  );
}
