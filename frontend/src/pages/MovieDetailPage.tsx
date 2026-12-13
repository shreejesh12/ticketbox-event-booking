import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import EventArtwork from '../components/EventArtwork';
import { api, type Event, type MovieDetails } from '../lib/api';
import { useBookingGate } from '../lib/bookingGate';
import { formatDateTime, formatPrice } from '../lib/format';

const tabs = ['About', 'Cast & crew', 'Showtimes'] as const;
type Tab = (typeof tabs)[number];

export default function MovieDetailPage() {
  const { id } = useParams();
  const { requestBooking } = useBookingGate();
  const [movie, setMovie] = useState<MovieDetails | null>(null);
  const [events, setEvents] = useState<Event[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [screeningError, setScreeningError] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>('About');

  useEffect(() => {
    const controller = new AbortController();
    setMovie(null);
    setError(null);
    setScreeningError(null);
    void api.getMovie(Number(id), controller.signal)
      .then(({ movie: result }) => {
        if (!controller.signal.aborted) setMovie(result);
      })
      .catch((caught: unknown) => {
        if (!controller.signal.aborted) setError(caught instanceof Error ? caught.message : 'Could not load movie details');
      });
    void api.listEvents(controller.signal)
      .then(({ events: results }) => {
        if (!controller.signal.aborted) setEvents(results);
      })
      .catch((caught: unknown) => {
        if (!controller.signal.aborted) setScreeningError(caught instanceof Error ? caught.message : 'Could not load local screening schedules');
      });
    return () => controller.abort();
  }, [id]);

  const screenings = useMemo(
    () => movie ? events.filter((event) => event.category === 'movie' && event.movieId === movie.id) : [],
    [events, movie],
  );

  if (error) return <div className="card mx-auto max-w-3xl" role="alert">{error}</div>;
  if (!movie) return <p className="card mx-auto max-w-3xl" role="status">Loading movie details…</p>;

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <Link to="/movies" className="btn-ghost">← All movies</Link>
      <section className="grid overflow-hidden rounded-[1.75rem] bg-ink-950 text-white shadow-lift lg:grid-cols-[minmax(17rem,0.8fr)_1.2fr]">
<<<<<<< HEAD
        <EventArtwork category="movie" imageUrl={movie.backdropUrl ?? movie.posterUrl} showListingLabel={false} className="min-h-[22rem] lg:min-h-[34rem]" />
        <div className="flex flex-col justify-center p-6 sm:p-10">
          <p className="eyebrow text-ink-300">NOW PLAYING · TMDb</p>
=======
        <EventArtwork category="movie" title={movie.title} imageUrl={movie.backdropUrl ?? movie.posterUrl} className="min-h-[22rem] lg:min-h-[34rem]" />
        <div className="flex flex-col justify-center p-6 sm:p-10">
          <p className="eyebrow text-brand-300">NOW PLAYING · TMDb</p>
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
          <h1 className="mt-3 font-display text-4xl leading-tight tracking-tight sm:text-5xl">{movie.title}</h1>
          <p className="mt-4 text-sm text-ink-200">
            {movie.genres.join(' · ') || 'Movie'}{movie.runtime ? ` · ${movie.runtime} min` : ''}
            {movie.releaseDate ? ` · ${movie.releaseDate.slice(0, 4)}` : ''}
          </p>
          <p className="mt-5 max-w-xl text-sm leading-7 text-ink-200">{movie.overview || 'Synopsis not available.'}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button type="button" className="btn-primary" onClick={() => setTab('Showtimes')}>
              View screenings
            </button>
            {movie.trailerUrl ? (
              <a className="btn-outline border-white/20 bg-white/5 text-white hover:bg-white/10" href={movie.trailerUrl} target="_blank" rel="noreferrer">
                Watch trailer
              </a>
            ) : null}
            <a className="btn-outline border-white/20 bg-white/5 text-white hover:bg-white/10" href={`https://www.themoviedb.org/movie/${movie.id}`} target="_blank" rel="noreferrer">
              TMDb details
            </a>
          </div>
        </div>
      </section>

      <section className="surface overflow-hidden">
<<<<<<< HEAD
        <div role="tablist" aria-label="Movie details" className="movie-detail-tabs flex overflow-x-auto border-b border-ink-200 dark:border-ink-700">
=======
        <div role="tablist" aria-label="Movie details" className="flex overflow-x-auto border-b border-ink-200">
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
          {tabs.map((item) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={tab === item}
              onClick={() => setTab(item)}
              className={`whitespace-nowrap border-b-2 px-5 py-4 text-sm font-semibold ${
<<<<<<< HEAD
                tab === item ? 'border-brand-600 text-ink-800 dark:text-white' : 'border-transparent text-ink-500'
=======
                tab === item ? 'border-brand-600 text-brand-800' : 'border-transparent text-ink-500'
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
              }`}
            >
              {item}
            </button>
          ))}
        </div>
        <div role="tabpanel" className="p-5 sm:p-7">
          {tab === 'About' ? (
            <div className="grid gap-5 sm:grid-cols-2">
              <div><p className="eyebrow text-ink-400">The film</p><p className="mt-2 text-sm leading-6 text-ink-600">{movie.overview || 'Synopsis not available.'}</p></div>
              <div className="grid grid-cols-2 gap-4">
                <div><p className="eyebrow text-ink-400">Genre</p><p className="mt-2 text-sm font-semibold">{movie.genres.join(', ') || 'Not listed'}</p></div>
                <div><p className="eyebrow text-ink-400">Runtime</p><p className="mt-2 text-sm font-semibold">{movie.runtime ? `${movie.runtime} min` : 'Not listed'}</p></div>
                <div><p className="eyebrow text-ink-400">Language</p><p className="mt-2 text-sm font-semibold">{movie.originalLanguage.toUpperCase()}</p></div>
                <div><p className="eyebrow text-ink-400">TMDb rating</p><p className="mt-2 text-sm font-semibold">{movie.voteAverage ? `${movie.voteAverage.toFixed(1)} / 10` : 'Not rated'}</p></div>
              </div>
            </div>
          ) : null}
          {tab === 'Cast & crew' ? (
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <p className="eyebrow text-ink-400">Cast</p>
                {movie.cast.length ? (
                  <ul className="mt-3 space-y-2">{movie.cast.map((person) => <li key={person.id} className="text-sm">{person.name}<span className="text-ink-400"> · {person.character}</span></li>)}</ul>
                ) : <p className="mt-3 text-sm text-ink-500">Cast details unavailable.</p>}
              </div>
              <div><p className="eyebrow text-ink-400">Director</p><p className="mt-3 text-sm font-medium">{movie.director ?? 'Not listed'}</p></div>
            </div>
          ) : null}
          {tab === 'Showtimes' ? (
            <div id="showtimes" className="space-y-3">
              {screeningError ? <p role="status" className="rounded-xl bg-amber-50 p-4 text-sm text-amber-900">{screeningError}</p> : null}
              {screenings.length ? screenings.map((event) => (
<<<<<<< HEAD
                <div key={event.id} className="movie-showtime-row flex flex-col gap-4 rounded-xl border border-ink-200 bg-white p-4 text-ink-900 dark:border-ink-700 dark:bg-ink-900 dark:text-white sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-ink-900 dark:text-white">{formatDateTime(event.startsAt)}</p>
                    <p className="mt-1 text-sm text-ink-600 dark:text-ink-300">{event.venue}</p>
                    <p className="mt-1 text-xs text-ink-500 dark:text-ink-400">{event.seatsAvailable} demo seats available</p>
                  </div>
                  <div className="flex shrink-0 items-center justify-between gap-4 sm:justify-end">
                    <span className="font-display text-xl text-ink-900 dark:text-white">{formatPrice(event.price)}</span>
                    <button type="button" className="btn-primary" onClick={() => requestBooking(event)}>Book</button>
=======
                <div key={event.id} className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-ink-50 p-4">
                  <div>
                    <p className="font-semibold">{event.venue}</p>
                    <p className="mt-1 text-sm text-ink-500">{formatDateTime(event.startsAt)}</p>
                    <p className="mt-1 text-xs text-ink-400">{event.seatsAvailable} demo seats available</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-display text-xl">{formatPrice(event.price)}</span>
                    <button type="button" className="btn-primary" onClick={() => requestBooking(event)}>Choose seats</button>
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
                  </div>
                </div>
              )) : (
                <div className="rounded-xl bg-ink-50 p-5">
                  <p className="font-semibold">No verified screening sessions are listed yet.</p>
                  <p className="mt-2 text-sm leading-6 text-ink-500">
                    TMDb provides movie details and artwork, not cinema showtimes. A TicketBox organiser must add a real session linked to TMDb movie ID {movie.id}; no showtime is invented here.
                  </p>
                </div>
              )}
            </div>
          ) : null}
        </div>
      </section>
      <p className="text-center text-xs text-ink-400">
        This product uses the TMDb API but is not endorsed or certified by TMDb.
      </p>
    </div>
  );
}
