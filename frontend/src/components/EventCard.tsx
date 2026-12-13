import { Link } from 'react-router-dom';
import CategoryBadge from './CategoryBadge';
import EventArtwork from './EventArtwork';
import { formatDay, formatPrice, formatTime, formatWeekday, hasStarted } from '../lib/format';
import type { Event } from '../lib/api';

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
  const eventLink = `/events/${event.id}`;

  return (
    <article
      className={`ticket-frame group overflow-hidden rounded-2xl transition duration-300 ${
        detail ? 'sm:grid sm:grid-cols-[minmax(0,1fr)_17rem]' : 'flex flex-col hover:-translate-y-1 hover:shadow-lift'
      }`}
    >
      <div className={detail ? 'sm:col-span-2' : ''}>
        {detail ? (
          <EventArtwork category={event.category} title={event.name} className="h-64 sm:h-[23rem]" />
        ) : (
          <Link to={eventLink} className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-brand-300">
            <EventArtwork category={event.category} title={event.name} className="aspect-[16/10] w-full" />
          </Link>
        )}
      </div>

      <div className={`flex items-start gap-4 p-5 ${detail ? 'sm:p-8' : ''}`}>
        <div className="flex w-14 shrink-0 flex-col items-center rounded-xl bg-brand-100 px-2 py-2.5 text-brand-800 ring-1 ring-brand-700/15 dark:bg-brand-500/15 dark:text-brand-200 dark:ring-brand-300/20">
          <span className="text-[10px] font-semibold uppercase tracking-[0.14em] opacity-80">{formatWeekday(event.startsAt)}</span>
          <span className="font-display text-[1.3rem] leading-tight">{formatDay(event.startsAt)}</span>
        </div>

        <div className="min-w-0 flex-1">
          {detail ? (
            <h1 className="font-display text-[1.8rem] leading-tight tracking-tight sm:text-4xl">{event.name}</h1>
          ) : (
            <h3 className="font-display text-[1.2rem] font-semibold leading-tight tracking-tight">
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
          detail ? 'ticket-perforation-side sm:flex-col sm:items-start sm:justify-center sm:p-7' : 'mt-auto'
        }`}
      >
        <div className="min-w-0">
          <p className="font-display text-[1.35rem] leading-none tracking-tight">{formatPrice(event.price)}</p>
          <p className={`mt-2 text-xs ${soldOut ? 'font-medium text-danger-500 dark:text-danger-300' : 'text-ink-500 dark:text-ink-300'}`}>
            {soldOut ? 'Sold out' : `${event.seatsAvailable} seats left`}
          </p>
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
          {started ? 'Started' : soldOut ? 'Sold out' : isAuthenticated ? 'Book tickets' : 'Sign in to book'}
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
      </div>
    </article>
  );
}
