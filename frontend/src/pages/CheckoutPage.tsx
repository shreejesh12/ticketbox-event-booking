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

export default function CheckoutPage() {
  const { eventId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const seats = useMemo(() => (searchParams.get('seats') ?? '').split(',').filter(Boolean), [searchParams]);
  const requestedTickets = Number(searchParams.get('tickets'));
  const ticketCount = seats.length || (Number.isInteger(requestedTickets) && requestedTickets > 0 ? requestedTickets : 0);
  const [event, setEvent] = useState<Event | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<string>('demo_card');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    void api.getEvent(Number(eventId), controller.signal)
      .then(({ event: result }) => {
        if (!controller.signal.aborted) setEvent(result);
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

  const validSeats = seats.length > 0
    && seats.every((seat) => /^[A-J](?:[1-9]|1[0-2])$/.test(seat))
    && new Set(seats).size === seats.length;

  if (!ticketCount || (seats.length > 0 && !validSeats)) {
    return <p className="card mx-auto max-w-3xl">No valid tickets were selected. <Link className="underline" to={`/book/${eventId}/tickets`}>Choose tickets</Link>.</p>;
  }
  if (loading) return <p className="card mx-auto max-w-3xl" role="status">Loading checkout…</p>;
  if (error && !event) return <p className="card mx-auto max-w-3xl" role="alert">{error}</p>;
  if (!event) return <p className="card mx-auto max-w-3xl" role="alert">Event not found.</p>;

  const seated = usesSeatSelection(event.category);
  if (seated && !seats.length) {
    return <p className="card mx-auto max-w-3xl">Choose assigned seats before checkout. <Link className="underline" to={`/book/${eventId}/seats`}>Choose seats</Link>.</p>;
  }
  if (!seated && seats.length) {
    return <p className="card mx-auto max-w-3xl">This event uses ticket quantities. <Link className="underline" to={`/book/${eventId}/tickets`}>Choose tickets</Link>.</p>;
  }

  const total = event.price * ticketCount;
  const selectionLabel = seats.length ? seats.join(', ') : `${ticketCount} ${ticketCount === 1 ? 'ticket' : 'tickets'}`;

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <Link to={`/book/${event.id}/${seated ? 'seats' : 'tickets'}`} className="btn-ghost">← Change {seated ? 'seats' : 'quantity'}</Link>
      <header>
        <p className="eyebrow text-brand-700">FINAL STEP · REVIEW</p>
        <h1 className="mt-1 font-display text-3xl sm:text-4xl">Confirm your booking</h1>
      </header>
      {error ? <p role="alert" className="rounded-xl bg-danger-500/10 px-4 py-3 text-sm text-danger-500">{error}</p> : null}
      <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_20rem]">
        <section className="ticket-frame overflow-hidden rounded-2xl">
          <EventArtwork category={event.category} title={event.name} imageUrl={event.imageUrl} className="h-48 sm:h-60" />
          <div className="space-y-4 p-5 sm:p-7">
            <div>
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
                Review the official event listing
              </a>
            ) : null}
          </div>
        </section>
        <aside className="card h-fit space-y-5">
          <h2 className="font-display text-xl">Order summary</h2>
          <div className="flex justify-between gap-4 text-sm">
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
          </button>
        </aside>
      </div>
    </div>
  );
}
