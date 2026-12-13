import { useCallback, useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import BookingDialog from '../components/BookingDialog';
import EventCard from '../components/EventCard';
import LiveVideoBackdrop from '../components/LiveVideoBackdrop';
import TicketMascots from '../components/TicketMascots';
import { useToast } from '../components/Toast';
import { api, type Event } from '../lib/api';
import { useBookingGate } from '../lib/bookingGate';
import { hasStarted } from '../lib/format';

export default function EventPage() {
  const { id } = useParams();
  const { user, loading: authLoading, requestBooking } = useBookingGate();
  const { showToast } = useToast();
  const [params, setParams] = useSearchParams();
  const resume = params.get('book') === '1';
  const [event, setEvent] = useState<Event | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [bookingEvent, setBookingEvent] = useState<Event | null>(null);

  const load = useCallback(async (signal?: AbortSignal) => {
    try {
      const response = await api.getEvent(Number(id), signal);
      if (!signal?.aborted) setEvent(response.event);
    } catch (caught) {
      if (!signal?.aborted) setError(caught instanceof Error ? caught.message : 'Could not load the event');
    }
  }, [id]);

  useEffect(() => {
    const controller = new AbortController();
    setEvent(null);
    setError(null);
    setBookingEvent(null);
    void load(controller.signal);
    return () => controller.abort();
  }, [load]);

  useEffect(() => {
    if (!resume || authLoading || !event) return;
    if (user && event.seatsAvailable > 0 && !hasStarted(event.startsAt)) setBookingEvent(event);
    setParams({}, { replace: true });
  }, [resume, authLoading, event, user, setParams]);

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <Link to="/events" className="btn-ghost">← All events</Link>
      <section className="relative isolate overflow-hidden rounded-2xl border border-brand-500/15 bg-ink-950 px-5 py-4 text-white shadow-card sm:flex sm:items-center sm:justify-between sm:px-7">
        <LiveVideoBackdrop className="z-0" />
        <div aria-hidden="true" className="stage-glow pointer-events-none absolute inset-0" />
        <div className="relative z-10">
          <p className="eyebrow text-brand-300">A little anticipation</p>
          <p className="mt-1 font-display text-xl tracking-tight sm:text-2xl">Your seat is waiting.</p>
          <a
            href="https://commons.wikimedia.org/wiki/File:Traditional_Music_in_the_Plaza_San_Francisco,_Quito.webm"
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-block text-[9px] text-white/60 underline decoration-white/25 underline-offset-2 hover:text-white"
          >
            Footage: Angela Drake · CC BY 3.0
          </a>
        </div>
        <TicketMascots className="relative z-10 mx-auto -my-3 w-full max-w-[19rem] sm:mx-0" />
      </section>
      {error ? <p role="alert" className="card">{error}</p> : event ? (
        <EventCard event={event} detail isAuthenticated={Boolean(user)} onBook={(selected) => requestBooking(selected, setBookingEvent)} />
      ) : <p className="card" role="status">Loading event…</p>}
      <BookingDialog
        event={bookingEvent}
        onClose={() => setBookingEvent(null)}
        onBooked={(message) => {
          showToast(message, 'success');
          void load();
        }}
      />
    </div>
  );
}
