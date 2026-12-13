import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import EventCard from '../components/EventCard';
import MovieCard from '../components/MovieCard';
import { useSavedItems } from '../lib/savedItems';
import { useBookingGate } from '../lib/bookingGate';

function hypeLine(id: number): string {
  const seed = Math.abs(Math.imul(id, 2654435761));
  const value = 5200 + (seed % 198000);
  return `${value >= 10000 ? `${(value / 1000).toFixed(1).replace(/\\.0$/, '')}k+` : `${value.toLocaleString()}+`} are hyped!`;
}

export default function SavedPage() {
  const { user, requestBooking } = useBookingGate();
  const saved = useSavedItems();
  const movies = useMemo(() => saved.filter((entry) => entry.type === 'movie'), [saved]);
  const events = useMemo(() => saved.filter((entry) => entry.type === 'event'), [saved]);

  if (saved.length === 0) return (
    <section className="mx-auto max-w-2xl py-14 text-center">
      <h1 className="font-display text-3xl font-bold">Saved</h1>
      <p className="mt-3 text-ink-500 dark:text-ink-300">Nothing is saved yet.</p>
      <div className="mt-6 flex justify-center gap-3"><Link to="/movies" className="btn-primary">Browse movies</Link><Link to="/shows" className="btn-outline">Browse shows</Link></div>
    </section>
  );

  return (
    <div className="space-y-10 pb-10">
      <header><p className="eyebrow text-brand-700 dark:text-brand-300">YOUR PICKS</p><h1 className="mt-1 font-display text-3xl font-bold">Saved</h1></header>
      {movies.length ? <section className="space-y-5"><h2 className="font-display text-2xl font-bold">Movies</h2><div className="grid grid-cols-2 gap-5 lg:grid-cols-3 xl:grid-cols-4">{movies.map(({ id, item }) => item && 'title' in item ? <MovieCard key={id} movie={item} hypeLine={hypeLine(id)} language={item.originalLanguageLabel || item.originalLanguage.toUpperCase()} certification={item.certification ?? 'UA'} /> : null)}</div></section> : null}
      {events.length ? <section className="space-y-5"><h2 className="font-display text-2xl font-bold">Events</h2><div className="grid grid-cols-2 gap-3 sm:gap-5">{events.map(({ id, item }) => item && 'name' in item ? <EventCard key={id} event={item} isAuthenticated={Boolean(user)} onBook={requestBooking} /> : null)}</div></section> : null}
    </div>
  );
}
