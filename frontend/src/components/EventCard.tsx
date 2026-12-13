import { Link } from 'react-router-dom';
import CategoryBadge from './CategoryBadge';
import EventArtwork from './EventArtwork';
import { formatDay, formatPrice, formatTime, formatWeekday, hasStarted } from '../lib/format';
import type { Event } from '../lib/api';
import { usesSeatSelection } from '../lib/bookingModes';
<<<<<<< HEAD
import SaveButton from './SaveButton';

function eventHype(event: Event): string {
  const seed = Math.abs(Math.imul(event.id, 2654435761));
  return `${(1200 + seed % 24800).toLocaleString()}+ are interested`;
}
=======
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3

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
<<<<<<< HEAD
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
=======
  const eventLink = event.category === 'movie' && event.movieId
    ? `/movies/${event.movieId}`
    : `/events/${event.id}`;

  return (
    <article
      className={`ticket-frame group overflow-hidden rounded-2xl transition duration-300 ${
        detail ? 'sm:grid sm:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]' : 'flex flex-col hover:-translate-y-1 hover:shadow-lift'
      }`}
    >
      <div className={detail ? 'sm:row-span-2' : ''}>
        {detail ? (
          <EventArtwork category={event.category} title={event.name} imageUrl={event.imageUrl} className="h-64 sm:h-full sm:min-h-[30rem]" />
        ) : (
          <Link to={eventLink} className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-brand-300">
            <EventArtwork category={event.category} title={event.name} imageUrl={event.imageUrl} className="aspect-[16/10] w-full" />
          </Link>
        )}
      </div>

      <div className={`flex items-start gap-4 p-5 ${detail ? 'sm:col-start-2 sm:p-7 sm:pb-5' : ''}`}>
        <div className="flex w-14 shrink-0 flex-col items-center rounded-xl bg-brand-100 px-2 py-2.5 text-brand-800 ring-1 ring-brand-700/15 dark:bg-brand-500/15 dark:text-brand-200 dark:ring-brand-300/20">
          <span className="text-[10px] font-semibold uppercase tracking-[0.14em] opacity-80">{formatWeekday(event.startsAt)}</span>
          <span className="font-display text-[1.3rem] leading-tight">{formatDay(event.startsAt)}</span>
        </div>

        <div className="min-w-0 flex-1">
          {detail ? (
            <h1 className="font-sans text-[1.75rem] font-semibold leading-tight tracking-tight sm:text-3xl">{event.name}</h1>
          ) : (
            <h3 className="font-sans text-[1.05rem] font-semibold leading-tight tracking-tight">
              <Link to={eventLink} className="underline-offset-4 hover:text-brand-500 hover:underline dark:hover:text-brand-300" title={event.name}>
                {event.name}
              </Link>
            </h3>
          )}
          <p className={`mt-1 text-sm text-ink-500 dark:text-ink-300 ${detail ? '' : 'truncate'}`} title={event.venue}>
            {event.venue}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1.5">
            <CategoryBadge category={event.category} />
            <span className="text-xs text-ink-400 dark:text-ink-300">
              {formatTime(event.startsAt)} <span aria-hidden="true">·</span> {event.eventCode}
            </span>
          </div>
        </div>
      </div>

      <div
        className={`ticket-perforation flex items-center justify-between gap-3 bg-ink-100/40 p-5 dark:bg-ink-900/50 ${
          detail ? 'ticket-perforation-side sm:col-start-2 sm:row-start-2 sm:flex-col sm:items-start sm:justify-center sm:p-7' : 'mt-auto'
        }`}
      >
        <div className="min-w-0">
          <p className="font-display text-[1.35rem] leading-none tracking-tight">{formatPrice(event.price)}</p>
          <p className={`mt-2 text-xs ${soldOut ? 'font-medium text-danger-500 dark:text-danger-300' : 'text-ink-500 dark:text-ink-300'}`}>
            {soldOut ? 'Sold out' : event.source === 'ticketmaster' ? 'Demo inventory' : `${event.seatsAvailable} ${usesSeatSelection(event.category) ? 'seats' : 'tickets'} left`}
          </p>
          {event.externalUrl ? (
            <a className="mt-1 block text-[11px] font-medium text-brand-700 underline" href={event.externalUrl} target="_blank" rel="noreferrer" onClick={(click) => click.stopPropagation()}>
              Official listing
            </a>
          ) : null}
        </div>
        <button
          type="button"
          onClick={() => onBook(event)}
          disabled={disabled}
          className={
            disabled
              ? 'btn cursor-not-allowed bg-ink-100 text-ink-400 dark:bg-ink-700 dark:text-ink-400'
              : 'btn-primary'
          }
        >
          {started ? 'Started' : soldOut ? 'Sold out' : isAuthenticated ? (usesSeatSelection(event.category) ? 'Choose seats' : 'Select tickets') : 'Sign in to book'}
          {disabled ? null : (
            <svg
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
            >
              <path d="M2.5 8h11M9.5 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </button>
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
      </div>
    </article>
  );
}
