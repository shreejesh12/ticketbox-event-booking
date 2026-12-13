import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import EventCard from '../components/EventCard';
import LiveVideoBackdrop from '../components/LiveVideoBackdrop';
import TicketMascots from '../components/TicketMascots';
import { api, type Event } from '../lib/api';
import { useBookingGate } from '../lib/bookingGate';
import { formatDateTime, formatPrice } from '../lib/format';

const tabs = ['Overview', 'Venue & time', 'Booking info'] as const;
type Tab = (typeof tabs)[number];

export default function EventPage() {
  const { id } = useParams();
  const { user, requestBooking } = useBookingGate();
  const [event, setEvent] = useState<Event | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>('Overview');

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
    void load(controller.signal);
    return () => controller.abort();
  }, [load]);

  return (
    <div className="mx-auto max-w-6xl space-y-5">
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
        <>
          <EventCard event={event} detail isAuthenticated={Boolean(user)} onBook={requestBooking} />
          <section className="surface overflow-hidden">
            <div role="tablist" aria-label="Event information" className="flex overflow-x-auto border-b border-ink-200 dark:border-ink-700">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab}
                  onClick={() => setActiveTab(tab)}
                  className={`whitespace-nowrap border-b-2 px-5 py-4 text-sm font-semibold transition ${
                    activeTab === tab
                      ? 'border-brand-500 text-brand-700 dark:text-brand-300'
                      : 'border-transparent text-ink-500 hover:text-ink-900 dark:text-ink-300 dark:hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div role="tabpanel" className="grid gap-5 p-5 sm:grid-cols-2 sm:p-7">
              {activeTab === 'Overview' ? (
                <>
                  <div>
                    <p className="eyebrow text-brand-600 dark:text-brand-300">About this event</p>
                    <h2 className="mt-2 font-display text-2xl">{event.name}</h2>
                    <p className="mt-2 text-sm leading-6 text-ink-500 dark:text-ink-300">
                      {event.description || `An upcoming ${event.category} experience at ${event.venue}. Booking in this app is a demo.`}
                    </p>
                    {event.externalUrl ? (
                      <a className="mt-3 inline-block text-sm font-semibold text-brand-700 underline" href={event.externalUrl} target="_blank" rel="noreferrer">
                        View official Ticketmaster listing
                      </a>
                    ) : null}
                  </div>
                  <div className="rounded-xl bg-ink-50 p-4 dark:bg-ink-900">
                    <p className="eyebrow text-ink-400">Event code</p>
                    <p className="mt-2 font-mono text-lg">{event.eventCode}</p>
                  </div>
                </>
              ) : null}
              {activeTab === 'Venue & time' ? (
                <>
                  <div>
                    <p className="eyebrow text-ink-400">Venue</p>
                    <p className="mt-2 font-semibold">{event.venue}</p>
                  </div>
                  <div>
                    <p className="eyebrow text-ink-400">Starts</p>
                    <p className="mt-2 font-semibold">{formatDateTime(event.startsAt)}</p>
                  </div>
                </>
              ) : null}
              {activeTab === 'Booking info' ? (
                <>
                  <div>
                    <p className="eyebrow text-ink-400">Ticket price</p>
                    <p className="mt-2 font-display text-2xl">{formatPrice(event.price)} <span className="font-sans text-sm text-ink-500">per {event.category === 'movie' || event.category === 'concert' || event.category === 'theatre' ? 'seat' : 'ticket'}</span></p>
                  </div>
                  <div>
                    <p className="eyebrow text-ink-400">Availability</p>
                    <p className="mt-2 font-semibold">Demo capacity · {event.seatsAvailable} tickets available</p>
                    <p className="mt-1 text-xs text-ink-400">Actual venue availability is shown by the official listing.</p>
                  </div>
                </>
              ) : null}
            </div>
          </section>
        </>
      ) : <p className="card" role="status">Loading event…</p>}
    </div>
  );
}
