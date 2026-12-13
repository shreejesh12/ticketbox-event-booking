import { Link } from 'react-router-dom';
import CategoryBadge from './CategoryBadge';
import EventArtwork from './EventArtwork';
import { formatDay, formatPrice, formatTime, formatWeekday, hasStarted } from '../lib/format';
import type { Event } from '../lib/api';
import { usesSeatSelection } from '../lib/bookingModes';
import SaveButton from './SaveButton';

function eventHype(event: Event): string {
  const seed = Math.abs(Math.imul(event.id, 2654435761));
  return `${(1200 + seed % 24800).toLocaleString()}+ are interested`;
}

interface EventCardProps {
  event: Event;
  detail?: boolean;
  isAuthenticated?: boolean;
  onBook: (event: Event) => void;
}

export default function EventCard({ event, detail = false, isAuthenticated = false, onBook }: EventCardProps) {
  const soldOut = event.seatsAvailable === 0;
  const started = hasStarted(event.startsAt);
  const disabled = soldOut || started;
  const eventLink = event.category === 'movie' && event.movieId ? `/movies/${event.movieId}` : `/events/${event.id}`;

  if (!detail) return (
    <Link to={eventLink} className="event-listing-card group block overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift dark:border-ink-700 dark:bg-ink-900">
      <div className="relative"><EventArtwork category={event.category} title={event.name} imageUrl={event.imageUrl} showDetails={false} className="event-listing-poster w-full transition-transform duration-500 group-hover:scale-[1.02]" /><SaveButton item={event} type="event" className="event-card-save absolute right-3 top-3" /></div>
      <div className="p-4 sm:p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="line-clamp-2 font-sans text-base font-bold leading-snug text-ink-900 dark:text-white">{event.name}</h3>
          <time className="shrink-0 rounded-full border border-ink-200 px-2.5 py-1.5 text-xs font-semibold text-ink-700 dark:border-ink-600 dark:text-ink-200" dateTime={event.startsAt}>{formatDay(event.startsAt)} {formatWeekday(event.startsAt)}</time>
        </div>
        <p className="mt-2 truncate text-sm text-ink-500 dark:text-ink-300" title={event.venue}>{event.venue}</p>
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-ink-200 pt-3 dark:border-ink-700">
          <span className="text-xs font-semibold text-brand-600 dark:text-brand-300">{eventHype(event)}</span>
          <span className="font-display text-lg font-semibold text-ink-900 dark:text-white">{formatPrice(event.price)}</span>
        </div>
        <button type="button" onClick={(click) => { click.preventDefault(); click.stopPropagation(); onBook(event); }} disabled={disabled} className={disabled ? 'btn mt-4 w-full cursor-not-allowed bg-ink-100 text-ink-500 dark:bg-ink-800 dark:text-ink-300' : 'btn-primary mt-4 w-full'}>
          {started ? 'Started' : soldOut ? 'Sold out' : isAuthenticated ? (usesSeatSelection(event.category) ? 'Choose seats' : 'Book') : 'Sign in to book'}
        </button>
      </div>
    </Link>
  );

  return (
    <article className="ticket-frame group overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-card dark:border-ink-800 dark:bg-black sm:grid sm:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
      <div className="block overflow-hidden sm:row-span-2"><div className="relative"><EventArtwork category={event.category} title={event.name} imageUrl={event.imageUrl} showDetails={false} className="h-64 sm:h-full sm:min-h-[30rem]" /><SaveButton item={event} type="event" className="event-card-save absolute right-3 top-3" /></div></div>
      <div className="flex min-w-0 flex-1 flex-col gap-3 p-4 sm:col-start-2 sm:p-7">
        <div className="flex items-start justify-between gap-3"><div className="min-w-0"><h1 className="font-sans text-[1.75rem] font-semibold leading-tight tracking-tight sm:text-3xl">{event.name}</h1><p className="mt-1 truncate text-sm text-ink-600 dark:text-ink-300" title={event.venue}>{event.venue}</p></div><time className="shrink-0 rounded-lg border border-ink-200 bg-ink-50 px-2.5 py-2 text-center text-ink-800 dark:border-ink-700 dark:bg-ink-900 dark:text-white" dateTime={event.startsAt}><span className="block text-[10px] font-semibold uppercase tracking-wide">{formatWeekday(event.startsAt)}</span><span className="font-display text-xl leading-tight">{formatDay(event.startsAt)}</span></time></div>
        <div className="flex flex-wrap items-center gap-2 text-xs text-ink-500 dark:text-ink-300"><CategoryBadge category={event.category} /><span>{formatTime(event.startsAt)}</span><span aria-hidden="true">·</span><span>{event.source === 'ticketmaster' ? 'Live listing' : `${event.seatsAvailable} ${usesSeatSelection(event.category) ? 'seats' : 'tickets'}`}</span></div>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-ink-200 pt-3 dark:border-ink-800"><div><p className="font-display text-xl leading-none">{formatPrice(event.price)}</p><p className={`mt-1 text-xs ${soldOut ? 'font-medium text-ink-700 dark:text-white' : 'text-ink-500 dark:text-ink-300'}`}>{started ? 'Event started' : soldOut ? 'Sold out' : 'Per ticket'}</p></div>{event.externalUrl ? <a className="text-[11px] font-medium text-ink-700 underline dark:text-ink-300" href={event.externalUrl} target="_blank" rel="noreferrer" onClick={(click) => click.stopPropagation()}>Official listing</a> : null}<button type="button" onClick={() => onBook(event)} disabled={disabled} className={disabled ? 'btn cursor-not-allowed bg-ink-100 text-ink-500 dark:bg-ink-800 dark:text-ink-300' : 'btn-primary'}>{started ? 'Started' : soldOut ? 'Sold out' : isAuthenticated ? (usesSeatSelection(event.category) ? 'Choose seats' : 'Book') : 'Sign in to book'}</button></div>
      </div>
    </article>
  );
}
