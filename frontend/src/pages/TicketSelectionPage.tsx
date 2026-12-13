import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api, type Event } from '../lib/api';
import { formatDateTime, formatPrice, hasStarted } from '../lib/format';
import { usesSeatSelection } from '../lib/bookingModes';

export default function TicketSelectionPage() {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState<Event | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    void api.getEvent(Number(eventId), controller.signal)
      .then(({ event: result }) => {
        if (!controller.signal.aborted) setEvent(result);
      })
      .catch((caught: unknown) => {
        if (!controller.signal.aborted) setError(caught instanceof Error ? caught.message : 'Could not load ticket options');
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [eventId]);

  if (loading) return <p className="card mx-auto max-w-3xl" role="status">Loading ticket options…</p>;
  if (error) return <p className="card mx-auto max-w-3xl" role="alert">{error}</p>;
  if (!event) return <p className="card mx-auto max-w-3xl" role="alert">Event not found.</p>;
  if (usesSeatSelection(event.category)) {
    return <p className="card mx-auto max-w-3xl">This event uses assigned seating. <Link className="underline" to={`/book/${event.id}/seats`}>Choose seats</Link>.</p>;
  }

  const maximum = Math.min(10, event.seatsAvailable);
  const closed = maximum < 1 || hasStarted(event.startsAt);

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Link to={`/events/${event.id}`} className="btn-ghost">← Back to event</Link>
      <header>
<<<<<<< HEAD
        <p className="eyebrow text-ink-800">TICKET QUANTITY</p>
=======
        <p className="eyebrow text-brand-700">TICKET QUANTITY</p>
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
        <h1 className="mt-1 font-display text-3xl sm:text-4xl">{event.name}</h1>
        <p className="mt-2 text-sm text-ink-500">{event.venue} · {formatDateTime(event.startsAt)}</p>
      </header>
      <section className="card mx-auto max-w-xl space-y-6">
        <div>
          <p className="eyebrow text-ink-400">How many tickets?</p>
          <p className="mt-1 text-sm text-ink-500">{event.seatsAvailable} tickets available · maximum {maximum} per booking</p>
        </div>
        <div className="flex items-center justify-between gap-4 rounded-2xl bg-ink-50 p-4">
          <button type="button" className="btn-outline h-11 w-11 px-0 text-xl" aria-label="Remove one ticket" disabled={closed || quantity <= 1} onClick={() => setQuantity((value) => Math.max(1, value - 1))}>−</button>
          <div className="text-center">
            <p className="font-display text-3xl">{quantity}</p>
            <p className="text-xs text-ink-500">{quantity === 1 ? 'ticket' : 'tickets'}</p>
          </div>
          <button type="button" className="btn-outline h-11 w-11 px-0 text-xl" aria-label="Add one ticket" disabled={closed || quantity >= maximum} onClick={() => setQuantity((value) => Math.min(maximum, value + 1))}>+</button>
        </div>
        <div className="flex items-center justify-between border-t border-ink-200 pt-4">
          <span className="text-sm text-ink-500">{quantity} × {formatPrice(event.price)}</span>
          <span className="font-display text-2xl">{formatPrice(event.price * quantity)}</span>
        </div>
        <button
          type="button"
          className="btn-primary w-full"
          disabled={closed}
          onClick={() => navigate(`/book/${event.id}/checkout?tickets=${quantity}`)}
        >
          {closed ? 'Booking unavailable' : 'Continue to checkout'}
        </button>
        <p className="text-center text-xs text-ink-400">Ticket quantity is simulated in this demo app; no real payment is processed.</p>
      </section>
    </div>
  );
}
