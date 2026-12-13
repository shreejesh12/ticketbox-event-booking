import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useBookingGate } from '../lib/bookingGate';
import EventCard from '../components/EventCard';
import EventArtwork from '../components/EventArtwork';
<<<<<<< HEAD
import { api, type Event, type EventFilters } from '../lib/api';

const emptyFilters: EventFilters = { name: '', venue: '', category: '', from: '', to: '', minPrice: '', maxPrice: '' };

=======
import CategoryIllustration, { categoryBackground, type ExploreCategoryId } from '../components/CategoryIllustration';
import { api, type CatalogueStatus, type Event, type EventFilters } from '../lib/api';

const emptyFilters: EventFilters = { name: '', venue: '', category: '', from: '', to: '', minPrice: '', maxPrice: '' };
const categoryChoices = [
  { id: 'music', label: 'Music', filter: 'concert' },
  { id: 'nightlife', label: 'Nightlife', filter: 'other' },
  { id: 'sports', label: 'Sports', filter: 'sports' },
  { id: 'performances', label: 'Performances', filter: 'theatre' },
  { id: 'fests', label: 'Fests & Fairs', filter: 'other' },
  { id: 'food', label: 'Food & Drinks', filter: 'other' },
  { id: 'social', label: 'Social Mixers', filter: 'other' },
  { id: 'movies', label: 'Movies', filter: 'movie' },
  { id: 'fitness', label: 'Fitness', filter: 'sports' },
  { id: 'conferences', label: 'Conferences', filter: 'conference' },
];
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3

function isFiltered(filters: EventFilters): boolean {
  return Object.values(filters).some((value) => `${value ?? ''}`.trim() !== '');
}

export default function EventsPage() {
  const { user, requestBooking } = useBookingGate();
  const [events, setEvents] = useState<Event[]>([]);
  const [filters, setFilters] = useState<EventFilters>(emptyFilters);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
<<<<<<< HEAD
=======
  const [catalogueStatus, setCatalogueStatus] = useState<CatalogueStatus | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<ExploreCategoryId | null>(null);
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3

  const controllerRef = useRef<AbortController | null>(null);

  const hasFilters = useMemo(() => isFiltered(filters), [filters]);

<<<<<<< HEAD
=======
  useEffect(() => {
    const controller = new AbortController();
    void api.catalogueStatus(controller.signal)
      .then(({ status }) => {
        if (!controller.signal.aborted) setCatalogueStatus(status);
      })
      .catch(() => {
        if (!controller.signal.aborted) setCatalogueStatus(null);
      });
    return () => controller.abort();
  }, []);

>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
  const load = useCallback(async (activeFilters: EventFilters) => {
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;
    const { signal } = controller;
    setLoading(true);
    setError(null);

    try {
      const response = isFiltered(activeFilters)
        ? await api.searchEvents(activeFilters, signal)
        : await api.listEvents(signal);
      if (!signal.aborted) setEvents(response.events);
    } catch (caught) {
      if (!signal.aborted) setError(caught instanceof Error ? caught.message : 'Could not load events');
    } finally {
      if (!signal.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void load(filters);
    }, 250);

    return () => {
      window.clearTimeout(timer);
      controllerRef.current?.abort();
    };
  }, [filters, load]);

  function update<K extends keyof EventFilters>(key: K, value: EventFilters[K]) {
    controllerRef.current?.abort();
    setFilters((current) => ({ ...current, [key]: value }));
  }

  function clearFilters() {
    controllerRef.current?.abort();
    setFilters(emptyFilters);
<<<<<<< HEAD
=======
    setSelectedCategory(null);
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
  }

  return (
    <div className="space-y-12 pb-8">
      <section className="relative isolate overflow-hidden rounded-[1.75rem] bg-ink-950 px-5 py-7 text-ink-50 shadow-lift sm:px-8 sm:py-9 lg:px-11">
<<<<<<< HEAD
        <div aria-hidden="true" className="pointer-events-none absolute -right-36 -top-44 h-[34rem] w-[34rem] rounded-full border border-brand-500/15" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-24 h-[25rem] w-[25rem] rounded-full border border-brand-500/15" />
        <div className="relative grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <div className="py-2">
            <p className="eyebrow text-brand-500">LIVE IN MUMBAI</p>
            <h1 className="mt-5 max-w-2xl font-display text-[2.6rem] leading-[0.98] tracking-[-0.035em] sm:text-6xl">
              Find your next <span className="text-brand-300">great night out.</span>
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-7 text-ink-200 sm:text-base">
              Live music, comedy and theatre, all in one place.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a href="#upcoming-events" className="btn-primary px-5 py-3">Explore events</a>
              <span className="text-xs text-ink-300">Browse freely. Book when it feels right.</span>
            </div>
            <div className="mt-7 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/10 pt-5">
              <div><p className="font-display text-2xl text-brand-300">{loading || error ? '—' : events.length}</p><p className="mt-0.5 text-[10px] uppercase tracking-[0.16em] text-ink-400">Event picks</p></div>
              <div><p className="font-display text-2xl text-brand-300">MUMBAI</p><p className="mt-0.5 text-[10px] uppercase tracking-[0.16em] text-ink-400">Local listings</p></div>
            </div>
          </div>
=======
        <div aria-hidden="true" className="pointer-events-none absolute -right-36 -top-44 h-[34rem] w-[34rem] rounded-full border border-brand-300/10" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-24 h-[25rem] w-[25rem] rounded-full border border-brand-300/10" />
        <div className="relative grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <div className="py-2">
            <p className="inline-flex items-center gap-2 rounded-full border border-brand-300/20 bg-brand-300/10 px-3 py-1.5 font-mono text-[10px] font-semibold tracking-[0.18em] text-brand-200">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-300" />
              LIVE MOMENTS, RIGHT HERE
            </p>
            <h1 className="mt-5 max-w-2xl font-display text-[2.6rem] leading-[0.98] tracking-[-0.035em] sm:text-6xl">
              Make room for a <span className="text-brand-300">night to remember.</span>
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-7 text-ink-200 sm:text-base">
              Find the show, match, or big idea you have been waiting for. Explore everything first; sign in only when you are ready to book.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a href="#upcoming-events" className="btn-primary px-5 py-3">
                Explore events
                <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="h-4 w-4">
                  <path d="M2.5 8h11M9.5 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <span className="text-xs text-ink-300">Browse freely. Book when it feels right.</span>
            </div>
            <div className="mt-9 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/10 pt-5">
              <div>
                <p className="font-display text-2xl text-brand-200">{loading || error ? '—' : events.length}</p>
                <p className="mt-0.5 text-[10px] uppercase tracking-[0.16em] text-ink-400">Upcoming events</p>
              </div>
              <div>
                <p className="font-display text-2xl text-brand-200">10</p>
                <p className="mt-0.5 text-[10px] uppercase tracking-[0.16em] text-ink-400">Event categories</p>
              </div>
              <div>
                <p className="font-display text-2xl text-brand-200">0</p>
                <p className="mt-0.5 text-[10px] uppercase tracking-[0.16em] text-ink-400">Pressure to sign in</p>
              </div>
            </div>
          </div>

>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
          <div className="relative mx-auto w-full max-w-xl">
            <EventArtwork
              category={events[0]?.category ?? 'concert'}
              title={events[0]?.name ?? 'Your next big night'}
              imageUrl={events[0]?.imageUrl}
<<<<<<< HEAD
              showDetails={false}
              className="aspect-[5/4] w-full rounded-2xl shadow-lift sm:aspect-[4/3]"
            />
=======
              className="aspect-[5/4] w-full rounded-2xl shadow-lift sm:aspect-[4/3]"
            />
            <div className="absolute -bottom-4 right-3 rounded-xl border border-white/10 bg-ink-900/90 px-4 py-3 shadow-lift backdrop-blur-md sm:-right-4">
              <p className="font-mono text-[9px] tracking-[0.16em] text-brand-300">THE GOOD STUFF</p>
              <p className="mt-1 text-xs text-ink-100">One ticket can change your whole week.</p>
            </div>
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
          </div>
        </div>
      </section>

      <section id="upcoming-events" className="scroll-mt-24 space-y-6 rounded-[1.5rem] bg-white p-4 shadow-card ring-1 ring-ink-200/50 dark:bg-ink-900/65 dark:ring-white/[0.07] sm:p-6 lg:p-8">
        <div>
          <h2 className="font-sans text-2xl font-bold tracking-tight text-ink-950 dark:text-white sm:text-[1.75rem]">Explore Events</h2>
        </div>

<<<<<<< HEAD
=======
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8">
          {categoryChoices.map(({ id, label, filter }) => {
            const selected = selectedCategory === id;
            const categoryId = id as ExploreCategoryId;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setSelectedCategory(selected ? null : categoryId);
                  update('category', selected ? '' : filter);
                }}
                aria-pressed={selected}
                className={`group flex aspect-[0.76] flex-col items-center overflow-hidden rounded-[1.35rem] border bg-gradient-to-b px-3 pb-2 pt-4 text-center shadow-[0_1px_3px_rgba(27,32,20,0.05)] transition duration-200 hover:-translate-y-1 hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-ink-950 ${
                  categoryBackground(categoryId)
                } ${
                  selected
                    ? 'border-brand-400 ring-2 ring-brand-300/50'
                    : 'border-brand-100 hover:border-brand-300 dark:border-ink-700 dark:hover:border-brand-500/60'
                }`}
              >
                <span className="flex min-h-10 items-center justify-center font-sans text-sm font-semibold leading-tight text-ink-800 dark:text-ink-100">
                  {label}
                </span>
                <span className="mt-auto block h-[115px] w-full sm:h-[130px]">
                  <CategoryIllustration category={categoryId} />
                </span>
              </button>
            );
          })}
        </div>
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3

        <div className="flex flex-col gap-3 border-t border-ink-200/80 pt-5 dark:border-ink-700/70 sm:flex-row sm:items-center">
          <div className="grid flex-1 gap-2 sm:grid-cols-[minmax(0,1fr)_11rem]">
            <input
              aria-label="Search by event name"
              className="input"
              placeholder="Search events"
              value={filters.name ?? ''}
              onChange={(event) => update('name', event.target.value)}
            />
            <input
              aria-label="Filter by venue"
              className="input"
              placeholder="Venue"
              value={filters.venue ?? ''}
              onChange={(event) => update('venue', event.target.value)}
            />
          </div>
          <div className="flex items-center justify-between gap-4 sm:justify-end">
            <span className="text-xs text-ink-500 dark:text-ink-400">
              {loading ? 'Finding events…' : `${events.length} ${events.length === 1 ? 'event' : 'events'}`}
            </span>
            {hasFilters ? (
              <button
                type="button"
                onClick={clearFilters}
<<<<<<< HEAD
                className="text-xs font-semibold text-brand-700 underline-offset-2 hover:underline dark:text-brand-600 dark:text-brand-300"
=======
                className="text-xs font-semibold text-brand-700 underline-offset-2 hover:underline dark:text-brand-300"
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
              >
                Clear filters
              </button>
            ) : null}
          </div>
        </div>

        <details className="group rounded-xl border border-ink-200 bg-white/70 dark:border-ink-700/80 dark:bg-ink-900/60">
          <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-xs font-semibold text-ink-600 marker:hidden dark:text-ink-300">
            <span>More ways to find an event</span>
<<<<<<< HEAD
            <span className="text-brand-600 dark:text-brand-300 transition-transform group-open:rotate-180" aria-hidden="true">⌄</span>
=======
            <span className="text-brand-300 transition-transform group-open:rotate-180" aria-hidden="true">⌄</span>
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
          </summary>
          <div className="grid gap-3 border-t border-ink-200 p-4 dark:border-ink-700/70 sm:grid-cols-2 lg:grid-cols-4">
              <label className="eyebrow text-ink-400">
                From
                <input
                  type="date"
                  className="input mt-1.5 font-normal normal-case tracking-normal"
                  value={filters.from ?? ''}
                  onChange={(event) => update('from', event.target.value)}
                />
              </label>
              <label className="eyebrow text-ink-400">
                To
                <input
                  type="date"
                  className="input mt-1.5 font-normal normal-case tracking-normal"
                  value={filters.to ?? ''}
                  onChange={(event) => update('to', event.target.value)}
                />
              </label>
              <label className="eyebrow text-ink-400">
                Min price
                <input
                  type="number"
                  min={0}
                  className="input mt-1.5 font-normal normal-case tracking-normal"
                  value={filters.minPrice ?? ''}
                  onChange={(event) => update('minPrice', event.target.value)}
                />
              </label>
              <label className="eyebrow text-ink-400">
                Max price
                <input
                  type="number"
                  min={0}
                  className="input mt-1.5 font-normal normal-case tracking-normal"
                  value={filters.maxPrice ?? ''}
                  onChange={(event) => update('maxPrice', event.target.value)}
                />
              </label>
          </div>
        </details>

        {error ? (
          <p role="alert" className="rounded-2xl border border-danger-500/25 bg-danger-500/10 px-4 py-3 text-sm font-medium text-danger-500 dark:text-danger-300">
            {error}
          </p>
        ) : null}
<<<<<<< HEAD
=======
        {!loading && !error && !hasFilters && catalogueStatus && !catalogueStatus.ticketmasterConfigured ? (
          <div className="rounded-2xl border border-brand-200 bg-brand-50 px-4 py-3 text-sm text-ink-700">
            Real Ticketmaster listings are not configured. Add <code className="font-mono">TICKETMASTER_API_KEY</code> to <code className="font-mono">backend/.env</code>; no sample events are displayed.
          </div>
        ) : null}

>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
        {loading ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
            {[0, 1, 2, 3, 4, 5].map((key) => (
              <div key={key} className="overflow-hidden rounded-2xl border border-ink-200 bg-white dark:border-ink-700/70 dark:bg-ink-800">
                <div className="aspect-[16/10] animate-pulse bg-ink-100 dark:bg-ink-700" />
                <div className="space-y-3 p-5">
                  <div className="h-4 w-2/3 animate-pulse rounded bg-ink-100 dark:bg-ink-700" />
                  <div className="h-3 w-1/2 animate-pulse rounded bg-ink-100 dark:bg-ink-700" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? null : events.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-ink-300 bg-white/70 px-6 py-12 text-center dark:border-ink-600 dark:bg-ink-900/60">
            <p className="font-display text-2xl tracking-tight">{hasFilters ? 'No events match just yet.' : 'No current event listings for Mumbai.'}</p>
            <p className="mt-2 text-sm text-ink-500 dark:text-ink-400">
<<<<<<< HEAD
              {hasFilters ? 'Try a wider date or price range, or clear your filters.' : 'Check back for new listings. Demo seat counts are illustrative, not live availability.'}
=======
              {hasFilters ? 'Try a wider date or price range, or clear your filters.' : 'The listing feed may have no events right now. No sample events are shown.'}
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
            </p>
            {hasFilters ? (
              <button type="button" className="btn-outline mt-5" onClick={clearFilters}>
                Clear filters
              </button>
            ) : null}
          </div>
        ) : (
<<<<<<< HEAD
          <div className="grid grid-cols-2 gap-3 sm:gap-5">
=======
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
            {events.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                isAuthenticated={Boolean(user)}
                onBook={requestBooking}
              />
            ))}
          </div>
        )}
      </section>

    </div>
  );
}
