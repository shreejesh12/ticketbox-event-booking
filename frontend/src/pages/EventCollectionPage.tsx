import { useEffect, useMemo, useState } from 'react';
import EventCard from '../components/EventCard';
import MovieCard from '../components/MovieCard';
<<<<<<< HEAD
import MovieSpotlight from '../components/MovieSpotlight';
import { api, type Event, type Movie } from '../lib/api';
import { useBookingGate } from '../lib/bookingGate';

interface EventCollectionPageProps { mode: 'movies' | 'shows' }

function hypeCount(movie: Movie): number {
  if (movie.hypeCount && movie.hypeCount > 0) return movie.hypeCount;
  // Stable generated popularity per movie ID, rather than a shared placeholder count.
  const seed = Math.abs(Math.imul(movie.id, 2654435761));
  return 5200 + (seed % 198000);
}

function formatHype(value: number): string {
  return value >= 10000 ? `${(value / 1000).toFixed(1).replace(/\.0$/, '')}k+` : `${value.toLocaleString()}+`;
=======
import { api, type CatalogueStatus, type Event, type Movie } from '../lib/api';
import { useBookingGate } from '../lib/bookingGate';

interface EventCollectionPageProps {
  mode: 'movies' | 'shows';
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
}

export default function EventCollectionPage({ mode }: EventCollectionPageProps) {
  const { user, requestBooking } = useBookingGate();
  const [events, setEvents] = useState<Event[]>([]);
  const [movies, setMovies] = useState<Movie[]>([]);
<<<<<<< HEAD
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [genre, setGenre] = useState('');
  const [language, setLanguage] = useState('');
  const [newReleases, setNewReleases] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
=======
  const [status, setStatus] = useState<CatalogueStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
<<<<<<< HEAD
=======
        const { status: result } = await api.catalogueStatus(controller.signal);
        if (controller.signal.aborted) return;
        setStatus(result);
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
        if (mode === 'movies') {
          const response = await api.listMovies(controller.signal);
          if (!controller.signal.aborted) setMovies(response.movies);
        } else {
          const response = await api.listEvents(controller.signal);
          if (!controller.signal.aborted) setEvents(response.events);
        }
      } catch (caught) {
<<<<<<< HEAD
        if (!controller.signal.aborted) setError(caught instanceof Error ? caught.message : `Could not load ${mode}`);
=======
        if (!controller.signal.aborted) {
          setError(caught instanceof Error ? caught.message : `Could not load ${mode}`);
        }
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    void load();
    return () => controller.abort();
  }, [mode]);

<<<<<<< HEAD
  const collection = useMemo(() => events.filter((event) => event.category === 'concert' || event.category === 'theatre'), [events]);
  const isMovies = mode === 'movies';
  const genres = Array.from(new Set(movies.flatMap((movie) => movie.genres ?? []))).sort();
  const filteredMovies = movies.filter((movie) => {
    const matchesQuery = `${movie.title} ${movie.overview}`.toLowerCase().includes(query.toLowerCase());
    const matchesGenre = !genre || (movie.genres ?? []).includes(genre);
    const matchesLanguage = !language || movie.originalLanguage.toLowerCase() === language.toLowerCase() || movie.originalLanguageLabel?.toLowerCase() === language.toLowerCase();
    return matchesQuery && matchesGenre && matchesLanguage;
  }).sort((a, b) => newReleases ? b.releaseDate.localeCompare(a.releaseDate) : 0);
  const count = isMovies ? filteredMovies.length : collection.length;
  const spotlightMovies = movies.slice(0, 5);

  return (
    <div className={`${isMovies ? 'movie-collection space-y-0' : 'space-y-10'} pb-10`}>
        {isMovies ? <MovieSpotlight movies={spotlightMovies} /> : (
          <section className="shows-hero relative isolate overflow-hidden rounded-[1.75rem] bg-ink-950 px-6 py-10 text-white shadow-lift sm:px-10 sm:py-14">
            <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-40 h-[32rem] w-[32rem] rounded-full border border-brand-500/15" />
            <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-24 h-[22rem] w-[22rem] rounded-full border border-brand-500/10" />
            <p className="eyebrow text-brand-300">LIVE IN MUMBAI</p>
            <h1 className="mt-3 max-w-3xl font-display text-4xl leading-tight tracking-tight sm:text-6xl">Make a night of it.</h1>
            <p className="mt-4 max-w-xl text-sm leading-6 text-ink-200 sm:text-base">Live music, comedy and theatre in one place.</p>
          </section>
        )}
=======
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
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3

      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
<<<<<<< HEAD
            <p className="mt-1 font-display text-3xl font-bold">{isMovies ? 'All movies' : 'Shows'}</p>
          </div>
          <span className="text-sm text-ink-500">{loading ? 'Loading…' : !isMovies ? `${count} ${count === 1 ? 'listing' : 'listings'}` : null}</span>
        </div>
        {error ? <div role="alert" className="card border border-amber-700/15 bg-ink-100 text-ink-900 dark:bg-ink-900 dark:text-white"><p className="font-semibold">Catalogue feed unavailable</p><p className="mt-1 text-sm">{error}</p></div> : null}
        {isMovies ? (
          <>
            <div className="movie-filter-row" aria-label="Movie filters">
              <button type="button" className={`movie-filter-chip ${showFilters ? 'is-selected' : ''}`} onClick={() => setShowFilters(!showFilters)} aria-expanded={showFilters}>
                <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 5h14M5.5 10h9M8 15h4" /></svg><span>Filters</span><span aria-hidden="true" className="movie-chevron">⌄</span>
              </button>
              {['English', 'Hindi'].map((item) => <button key={item} type="button" className={`movie-filter-chip ${language === item ? 'is-selected' : ''}`} aria-pressed={language === item} onClick={() => setLanguage(language === item ? '' : item)}>{item}</button>)}
              <button type="button" className={`movie-filter-chip ${newReleases ? 'is-selected' : ''}`} aria-pressed={newReleases} onClick={() => setNewReleases(!newReleases)}>New Releases</button>
            </div>
            {showFilters ? <div className="movie-expanded-filter"><label htmlFor="movie-genre">Genre</label><select id="movie-genre" className="input" value={genre} onChange={(event) => setGenre(event.target.value)}><option value="">All genres</option>{genres.map((item) => <option key={item} value={item}>{item}</option>)}</select><label className="sr-only" htmlFor="movie-search">Search movies</label><input id="movie-search" className="input" placeholder="Search movies" value={query} onChange={(event) => setQuery(event.target.value)} /></div> : null}
          </>
        ) : null}
        {loading ? <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6">{[0, 1, 2, 3, 4, 5].map((item) => <div key={item} className="aspect-[0.68] animate-pulse rounded-2xl bg-ink-100 dark:bg-ink-800" />)}</div> : !error && count === 0 ? <div className="card text-center dark:bg-black"><p className="font-display text-xl">No current listings found for Mumbai.</p><p className="mt-2 text-sm text-ink-500">{isMovies ? 'Browse the curated film catalogue. Demo prices and screenings are illustrative, not live showtimes.' : 'No shows are available right now.'}</p></div> : (
          <div className={`grid gap-5 ${isMovies ? 'movie-listing-grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
            {isMovies ? filteredMovies.map((movie) => <MovieCard key={movie.id} movie={movie} hype={formatHype(hypeCount(movie))} language={movie.originalLanguageLabel || movie.originalLanguage.toUpperCase()} certification={movie.certification ?? 'UA'} />) : collection.map((event) => <EventCard key={event.id} event={event} isAuthenticated={Boolean(user)} onBook={requestBooking} />)}
          </div>
        )}
        {isMovies ? <p className="text-center text-xs text-ink-400">This product uses the TMDb API but is not endorsed or certified by TMDb. <a className="text-brand-600 underline dark:text-brand-400" href="https://www.themoviedb.org/" target="_blank" rel="noreferrer">TMDb</a></p> : null}
=======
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
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
      </section>
    </div>
  );
}
