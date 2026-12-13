import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import AccountNavigation from '../components/AccountNavigation';
import EventCard from '../components/EventCard';
import { useAuth } from '../context/AuthContext';
import { api, type Event } from '../lib/api';
import { useBookingGate } from '../lib/bookingGate';
import { savedEventIds } from '../lib/savedEvents';
<<<<<<< HEAD
import { useTheme, type Theme } from '../theme';
=======
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3

type AccountSection = 'saved-events' | 'payment-methods' | 'settings';
const validSections: AccountSection[] = ['saved-events', 'payment-methods', 'settings'];

export default function AccountPage() {
  const { section } = useParams();
  const sectionIsValid = validSections.includes(section as AccountSection);
  const currentSection = sectionIsValid ? section as AccountSection : 'saved-events';
  const { user } = useAuth();
<<<<<<< HEAD
  const { theme, setTheme } = useTheme();
=======
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
  const { requestBooking } = useBookingGate();
  const [events, setEvents] = useState<Event[]>([]);
  const [savedIds] = useState(savedEventIds);
  const [loading, setLoading] = useState(currentSection === 'saved-events');
  const [error, setError] = useState<string | null>(null);
  const [emailUpdates, setEmailUpdates] = useState(() => window.localStorage.getItem('ticketbox.email-updates') === 'true');

  useEffect(() => {
    if (currentSection !== 'saved-events') return;
    const controller = new AbortController();
    void api.listEvents(controller.signal)
      .then(({ events: results }) => {
        if (!controller.signal.aborted) setEvents(results.filter((event) => savedIds.includes(event.id)));
      })
      .catch((caught: unknown) => {
        if (!controller.signal.aborted) setError(caught instanceof Error ? caught.message : 'Could not load saved events');
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [currentSection, savedIds]);

  const title = currentSection === 'saved-events'
    ? 'Saved events'
    : currentSection === 'payment-methods'
      ? 'Payment methods'
      : 'Settings';

  if (!sectionIsValid) return <Navigate to="/profile" replace />;

  return (
<<<<<<< HEAD
    <div className="account-layout mx-auto grid max-w-6xl gap-6 lg:grid-cols-[15rem_minmax(0,1fr)]">
      <aside className="space-y-4">
        <div className="card">
          <p className="eyebrow text-ink-700 dark:text-ink-300">MY ACCOUNT</p>
=======
    <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[15rem_minmax(0,1fr)]">
      <aside className="space-y-4">
        <div className="card">
          <p className="eyebrow text-brand-600 dark:text-brand-300">MY ACCOUNT</p>
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
          <p className="mt-2 truncate font-semibold">{user?.name}</p>
          <p className="mt-1 truncate text-xs text-ink-500 dark:text-ink-300">{user?.email}</p>
        </div>
        <AccountNavigation />
      </aside>
      <section className="card min-h-80">
<<<<<<< HEAD
        <p className="eyebrow text-ink-700 dark:text-ink-300">ACCOUNT</p>
=======
        <p className="eyebrow text-brand-600 dark:text-brand-300">ACCOUNT</p>
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
        <h1 className="mt-1 font-display text-3xl">{title}</h1>

        {currentSection === 'saved-events' ? (
          <div className="mt-6 space-y-5">
            {error ? <p role="alert" className="text-sm text-danger-500 dark:text-danger-300">{error}</p> : null}
            {loading ? <p role="status" className="text-sm text-ink-500">Loading saved events…</p> : null}
            {!loading && !error && !events.length ? (
              <div className="rounded-2xl border border-dashed border-ink-300 px-5 py-10 text-center dark:border-ink-600">
                <p className="font-display text-xl">Nothing saved yet</p>
                <p className="mt-2 text-sm text-ink-500 dark:text-ink-300">Save a movie from its detail page to find it here.</p>
                <Link to="/movies" className="btn-primary mt-5">Browse movies</Link>
              </div>
            ) : null}
            {events.length ? (
              <div className="grid gap-5 sm:grid-cols-2">
                {events.map((event) => <EventCard key={event.id} event={event} isAuthenticated onBook={requestBooking} />)}
              </div>
            ) : null}
          </div>
        ) : null}

        {currentSection === 'payment-methods' ? (
          <div className="mt-6 max-w-2xl rounded-2xl border border-ink-200 p-5 dark:border-ink-700">
            <p className="font-semibold">No payment methods saved</p>
            <p className="mt-2 text-sm leading-6 text-ink-500 dark:text-ink-300">
              This demo does not connect to a payment provider or store card details. Checkout confirms a demo booking only; no real charge is made.
            </p>
          </div>
        ) : null}

        {currentSection === 'settings' ? (
          <div className="mt-6 max-w-2xl space-y-5">
<<<<<<< HEAD
            <fieldset className="rounded-xl border border-ink-200 p-4 dark:border-ink-700">
              <legend className="px-1 text-sm font-semibold">Appearance</legend>
              <p className="mb-3 text-xs text-ink-500 dark:text-ink-300">Choose light or dark. Your choice is saved on this device.</p>
              <div className="flex flex-wrap gap-3">
                {(['light', 'dark'] as Theme[]).map((value) => <label key={value} className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-4 py-2 text-sm capitalize ${theme === value ? 'border-brand-500 bg-brand-500/10' : 'border-ink-200 dark:border-ink-700'}`}><input type="radio" name="appearance" value={value} checked={theme === value} onChange={() => setTheme(value)} className="accent-brand-500" />{value}</label>)}
              </div>
            </fieldset>
=======
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
            <label className="flex items-start gap-3 rounded-xl border border-ink-200 p-4 dark:border-ink-700">
              <input
                type="checkbox"
                className="mt-1 accent-brand-500"
                checked={emailUpdates}
                onChange={(event) => {
                  setEmailUpdates(event.target.checked);
                  window.localStorage.setItem('ticketbox.email-updates', String(event.target.checked));
                }}
              />
              <span><span className="block text-sm font-semibold">Event updates</span><span className="mt-1 block text-xs text-ink-500 dark:text-ink-300">Save your preference for event announcements. Emails are not sent by this demo.</span></span>
            </label>
          </div>
        ) : null}
      </section>
    </div>
  );
}
