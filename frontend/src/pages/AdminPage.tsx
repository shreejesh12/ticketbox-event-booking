import { useCallback, useEffect, useState } from 'react';
import CategoryBadge from '../components/CategoryBadge';
import Dialog from '../components/Dialog';
import EventArtwork from '../components/EventArtwork';
import EventFormDialog from '../components/EventFormDialog';
import SeatDialog from '../components/SeatDialog';
import { useToast } from '../components/Toast';
import { api, type Event } from '../lib/api';
import { formatDateTime, formatPrice } from '../lib/format';

export default function AdminPage() {
  const { showToast } = useToast();
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Event | null>(null);
  const [seatEvent, setSeatEvent] = useState<Event | null>(null);
  const [pendingDelete, setPendingDelete] = useState<Event | null>(null);
  const [deleting, setDeleting] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await api.listEvents();
      setEvents(response.events);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not load events');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function confirmDelete() {
    if (!pendingDelete) return;
    setDeleting(true);

    try {
      await api.deleteEvent(pendingDelete.id);
      showToast(`${pendingDelete.name} deleted`, 'info');
      setPendingDelete(null);
      await load();
    } catch (caught) {
      showToast(caught instanceof Error ? caught.message : 'Could not delete that event', 'error');
    } finally {
      setDeleting(false);
    }
  }

  const totalSeats = events.reduce((sum, event) => sum + event.seatsAvailable, 0);
  const soldOutEvents = events.filter((event) => event.seatsAvailable === 0).length;
  const venueCount = new Set(events.map((event) => event.venue)).size;

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
<<<<<<< HEAD
          <p className="eyebrow text-ink-700 dark:text-ink-300">Catalogue</p>
=======
          <p className="eyebrow text-brand-600 dark:text-brand-300">Catalogue</p>
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
          <h1 className="mt-1.5 font-sans text-3xl font-semibold leading-tight tracking-tight">Manage events</h1>
          <p className="mt-1 text-sm text-ink-500 dark:text-ink-300">
            {events.length} upcoming event{events.length === 1 ? '' : 's'} · {totalSeats} seats on sale
          </p>
        </div>
        <button
          type="button"
          className="btn-primary"
          onClick={() => {
            setEditing(null);
            setFormOpen(true);
          }}
        >
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="h-3.5 w-3.5">
            <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          </svg>
          New event
        </button>
      </div>

      <section aria-label="Event catalogue overview" className="grid gap-4 sm:grid-cols-3">
        {[
          { label: 'Upcoming events', value: loading ? '—' : events.length, note: `${venueCount} venues represented` },
          { label: 'Seats available', value: loading ? '—' : totalSeats, note: 'Across upcoming events' },
          { label: 'Sold out', value: loading ? '—' : soldOutEvents, note: 'Events with no seats left' },
        ].map((metric) => (
          <div key={metric.label} className="surface relative overflow-hidden p-5">
<<<<<<< HEAD
            <div aria-hidden="true" className="absolute -right-7 -top-8 h-24 w-24 rounded-full bg-ink-500/10 blur-xl" />
=======
            <div aria-hidden="true" className="absolute -right-7 -top-8 h-24 w-24 rounded-full bg-brand-400/10 blur-xl" />
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
            <p className="relative text-xs font-medium uppercase tracking-[0.12em] text-ink-500 dark:text-ink-300">{metric.label}</p>
            <p className="relative mt-3 font-sans text-3xl font-semibold tracking-tight text-ink-950 dark:text-white">{metric.value}</p>
            <p className="relative mt-1 text-xs text-ink-400 dark:text-ink-400">{metric.note}</p>
          </div>
        ))}
      </section>

      {error ? (
        <p className="rounded-xl bg-danger-500/10 px-4 py-3 text-sm font-medium text-danger-500 ring-1 ring-danger-500/20 dark:text-danger-300">
          {error}
        </p>
      ) : null}

      {loading ? (
        <div className="space-y-3">
          {[0, 1, 2, 3].map((key) => (
            <div key={key} className="h-20 animate-pulse rounded-2xl bg-ink-100 dark:bg-ink-800" />
          ))}
        </div>
      ) : events.length === 0 ? (
        <div className="card text-center">
          <h2 className="font-display text-lg tracking-tight">No upcoming events</h2>
          <p className="mt-1 text-sm text-ink-500 dark:text-ink-300">Create the first one to get the catalogue going.</p>
        </div>
      ) : (
        <div className="surface overflow-hidden">
          <p className="border-b border-ink-200 px-4 py-2 text-xs text-ink-600 sm:hidden dark:border-ink-700 dark:text-ink-300">
            Swipe the table to see actions.
          </p>
          <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Events table">
          <table className="w-full min-w-[36rem] text-left text-sm">
            <thead className="border-b border-ink-200/70 bg-ink-100/60 text-[11px] uppercase tracking-[0.12em] text-ink-500 dark:border-ink-700/60 dark:bg-ink-900/40 dark:text-ink-300">
              <tr>
                <th className="px-4 py-3 font-semibold">Event</th>
                <th className="hidden px-4 py-3 font-semibold sm:table-cell">Starts</th>
                <th className="px-4 py-3 font-semibold">Price</th>
                <th className="px-4 py-3 font-semibold">Seats</th>
                <th className="px-4 py-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100 dark:divide-ink-700/60">
              {events.map((event) => (
                <tr
                  key={event.id}
                  className="align-middle transition-colors duration-150 hover:bg-ink-50/80 dark:hover:bg-ink-700/25"
                >
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-3">
                      <EventArtwork category={event.category} title={event.name} showDetails={false} className="h-12 w-16 shrink-0 rounded-lg" />
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-medium">{event.name}</span>
                          <CategoryBadge category={event.category} />
                        </div>
                        <p className="mt-0.5 text-xs text-ink-400">
                          {event.venue} · {event.eventCode}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="hidden px-4 py-3.5 text-ink-500 sm:table-cell dark:text-ink-300">
                    {formatDateTime(event.startsAt)}
                  </td>
                  <td className="px-4 py-3.5">{formatPrice(event.price)}</td>
                  <td className="px-4 py-3.5">
                    <span className={event.seatsAvailable === 0 ? 'font-medium text-danger-500 dark:text-danger-300' : ''}>
                      {event.seatsAvailable}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex flex-wrap items-center justify-end gap-1.5">
                      <button
                        type="button"
                        className="btn-outline px-2.5 py-1.5 text-xs"
                        onClick={() => {
                          setEditing(event);
                          setFormOpen(true);
                        }}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn-ghost px-2.5 py-1.5 text-xs"
                        onClick={() => setSeatEvent(event)}
                      >
                        Add seats
                      </button>
                      <button
                        type="button"
                        className="btn px-2.5 py-1.5 text-xs text-danger-500 hover:bg-danger-500/10 active:scale-[0.985] dark:text-danger-300"
                        onClick={() => setPendingDelete(event)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        </div>
      )}

      <EventFormDialog
        open={formOpen}
        event={editing}
        onClose={() => setFormOpen(false)}
        onSaved={(message) => {
          showToast(message, 'success');
          void load();
        }}
      />

      <SeatDialog
        event={seatEvent}
        onClose={() => setSeatEvent(null)}
        onSaved={(message) => {
          showToast(message, 'success');
          void load();
        }}
      />

      <Dialog
        open={pendingDelete !== null}
        title="Delete this event?"
        description={pendingDelete ? `${pendingDelete.name} will be removed from the catalogue. Existing bookings stay in booking history.` : undefined}
        onClose={() => setPendingDelete(null)}
        footer={
          <>
            <button type="button" className="btn-ghost" onClick={() => setPendingDelete(null)} disabled={deleting}>
              Keep it
            </button>
            <button
              type="button"
              className="btn bg-danger-500 text-white shadow-btn hover:-translate-y-px hover:bg-danger-500/90 hover:shadow-btn-hover active:translate-y-0 active:scale-[0.985]"
              onClick={() => void confirmDelete()}
              disabled={deleting}
            >
              {deleting ? 'Deleting…' : 'Delete event'}
            </button>
          </>
        }
      >
        <p className="text-sm text-ink-500 dark:text-ink-300">This cannot be undone.</p>
      </Dialog>
    </div>
  );
}
