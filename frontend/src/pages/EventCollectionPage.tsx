import { useEffect, useMemo, useState } from 'react';
import EventCard from '../components/EventCard';
import MovieCard from '../components/MovieCard';
import { api, type CatalogueStatus, type Event, type Movie } from '../lib/api';
import { useBookingGate } from '../lib/bookingGate';

interface EventCollectionPageProps {
  mode: 'movies' | 'shows';
}

export default function EventCollectionPage({ mode }: EventCollectionPageProps) {
  const { user, requestBooking } = useBookingGate();
  const [events, setEvents] = useState<Event[]>([]);
  const [movies, setMovies] = useState<Movie[]>([]);
  const [status, setStatus] = useState<CatalogueStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const { status: result } = await api.catalogueStatus(controller.signal);
        if (controller.signal.aborted) return;
        setStatus(result);
        if (mode === 'movies') {
          const response = await api.listMovies(controller.signal);
          if (!controller.signal.aborted) setMovies(response.movies);
        } else {
          const response = await api.listEvents(controller.signal);
          if (!controller.signal.aborted) setEvents(response.events);
        }
      } catch (caught) {
        if (!controller.signal.aborted) {
          setError(caught instanceof Error ? caught.message : `Could not load ${mode}`);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    void load();
    return () => controller.abort();
  }, [mode]);

  const collection = useMemo(
    () => events.filter((event) => event.category === 'concert' || event.category === 'theatre'),
    [events],
  );
  const isMovies = mode === 'movies';
  const count = isMovies ? movies.length : collection.length;

  return (
    <div className="space-y-8 pb-10">
      <section className="relative isolate overflow-hidden rounded-[1.75rem] bg-ink-950 px-6 py-10 text-white shadow-lift sm:px-10 sm:py-14">
        <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-20 h-80 w-80 rounded-full border border-brand-300/15" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-2 -top-12 h-60 w-60 rounded-full border border-brand-300/10" />
        <p className="eyebrow text-brand-300">{isMovies ? 'ON THE BIG SCREEN' : 'LIVE, IN PERSON'}</p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl leading-tight tracking-tight sm:text-6xl">
          {isMovies ? 'Stories worth going out for.' : 'Make a night of it.'}
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-6 text-ink-200 sm:text-base">
          {isMovies
            ? 'Real currently-playing movies and posters from TMDb. Screening times are listed only when configured by an event organiser.'
            : 'Live music and theatre listings from Ticketmaster for Mumbai, with official source links.'}
        </p>
      </section>

      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="eyebrow text-brand-700">{isMovies ? 'NOW PLAYING · INDIA' : 'COMING UP · MUMBAI'}</p>
            <h2 className="mt-1 font-display text-3xl">{isMovies ? 'Movies' : 'Shows'}</h2>
          </div>
          <span className="text-sm text-ink-500">
            {loading ? 'Loading…' : `${count} ${count === 1 ? 'listing' : 'listings'}`}
          </span>
        </div>
        {error ? (
          <div role="alert" className="card border border-amber-700/15 bg-amber-50 text-amber-950">
            <p className="font-semibold">Catalogue feed unavailable</p>
            <p className="mt-1 text-sm">{error}</p>
          </div>
        ) : null}
        {!loading && !error && status && ((isMovies && !status.tmdbConfigured) || (!isMovies && !status.ticketmasterConfigured)) ? (
          <div className="card border border-brand-300 bg-brand-50">
            <p className="font-semibold">Live catalogue not configured</p>
            <p className="mt-1 text-sm text-ink-600">
              {isMovies
                ? 'Add TMDB_ACCESS_TOKEN to backend/.env to load genuine movie posters and details.'
                : 'Add TICKETMASTER_API_KEY to backend/.env to load real event listings.'}
            </p>
          </div>
        ) : null}
        {loading ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[0, 1, 2, 3].map((index) => <div key={index} className="h-72 animate-pulse rounded-2xl bg-ink-100" />)}
          </div>
        ) : !error && count === 0 ? (
          <div className="card text-center">
            <p className="font-display text-xl">No current listings found for Mumbai.</p>
            <p className="mt-2 text-sm text-ink-500">
              {isMovies
                ? 'TMDb does not supply cinema showtimes. Movie sessions appear here after an organiser adds a verified screening.'
                : 'Ticketmaster may not have events available for this city right now. No sample events are shown.'}
            </p>
          </div>
        ) : (
          <div className={`grid gap-5 ${isMovies ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
            {isMovies
              ? movies.map((movie) => <MovieCard key={movie.id} movie={movie} />)
              : collection.map((event) => (
                <EventCard key={event.id} event={event} isAuthenticated={Boolean(user)} onBook={requestBooking} />
              ))}
          </div>
        )}
        {isMovies ? (
          <p className="text-center text-xs text-ink-400">
            This product uses the TMDb API but is not endorsed or certified by TMDb.{' '}
            <a className="underline" href="https://www.themoviedb.org/" target="_blank" rel="noreferrer">TMDb</a>
          </p>
        ) : null}
      </section>
    </div>
  );
}
