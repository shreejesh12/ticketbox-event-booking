import { Link } from 'react-router-dom';
import type { Event, Movie } from '../lib/api';

type Tile = {
  category: string;
  label: string;
  href: string;
  tint: string;
  icon: JSX.Element;
};
const tiles: Tile[] = [
  { category: 'movie', label: 'Movies', href: '/movies', tint: 'pink', icon: <><rect x="5" y="5" width="14" height="14" rx="2"/><path d="m9 5 3 4m3-4 3 4M9 15l3 4m3-4 3 4M5 10h14"/></> },
  { category: 'concert', label: 'Concerts', href: '/events', tint: 'blue', icon: <><path d="M9 18V5l10-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="16" cy="16" r="3"/></> },
  { category: 'theatre', label: 'Theatre', href: '/shows', tint: 'peach', icon: <><path d="M4 5c4 0 5 2 8 2s4-2 8-2v12c-4 0-5-2-8-2s-4 2-8 2V5Z"/><path d="M9 9c1-1 2-1 3 0m2 0c1-1 2-1 3 0m-8 4c1 1 2 2 3 0m2 0c1 1 2 2 3 0"/></> },
  { category: 'sports', label: 'Sports', href: '/events', tint: 'amber', icon: <><circle cx="12" cy="12" r="9"/><path d="m7 4 3 5-3 6m10-11-3 5 3 6m-10 0 5 2 5-2M10 9h4l2 3-2 3h-4l-2-3 2-3Z"/></> },
  { category: 'other', label: 'Other events', href: '/events', tint: 'cream', icon: <><path d="M4 5h16v12H9l-5 4V5Z"/><circle cx="9" cy="11" r="1" fill="currentColor"/><circle cx="15" cy="11" r="1" fill="currentColor"/><path d="M8 14c2 2 6 2 8 0"/></> },
  { category: 'comedy', label: 'Comedy', href: '/events', tint: 'peach', icon: <><path d="M5 7c4-3 10-3 14 0v8c-4 4-10 4-14 0V7Z"/><path d="M9 11h.01M15 11h.01m-6 2c1 3 5 3 6 0"/></> },
  { category: 'festivals', label: 'Festivals', href: '/events', tint: 'violet', icon: <><path d="M4 20V8l8-5 8 5v12M8 20v-6h8v6M4 9h16"/><path d="M12 3V1m-7 5L4 4m15 2 1-2"/></> },
  { category: 'screenings', label: 'Screenings', href: '/events', tint: 'gold', icon: <><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 8v8l7-4-7-4Z"/></> },
];

export default function ExploreEvents({ events, movies }: { events: Event[]; movies: Movie[] }) {
  const available = new Set(events.map((event) => event.category));
  const hasComedy = events.some((event) => event.category === 'other' && /comedy|jokes|improv/i.test(event.name));
  const hasFestival = events.some((event) => /festival|nye/i.test(event.name));
  const hasScreenings = events.some((event) => event.category === 'movie');
  return (
    <section className="explore-events" aria-labelledby="explore-events-heading">
      <h2 id="explore-events-heading" className="mb-4 font-display text-2xl font-bold sm:text-3xl">Explore Events</h2>
      <div className="explore-event-grid">
        {tiles.filter((tile) => tile.category === 'movie' ? movies.length > 0 : tile.category === 'comedy' ? hasComedy : tile.category === 'festivals' ? hasFestival : tile.category === 'screenings' ? hasScreenings : available.has(tile.category)).map((tile) => (
          <Link key={tile.category} to={tile.href} className={`explore-event-tile tint-${tile.tint}`} aria-label={`Browse ${tile.label}`}>
            <span className="explore-event-label">{tile.label}</span>
            <span className="explore-event-illustration" aria-hidden="true"><svg viewBox="0 0 24 24">{tile.icon}</svg></span>
          </Link>
        ))}
      </div>
    </section>
  );
}
