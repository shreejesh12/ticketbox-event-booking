import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import CategoryBadge from '../components/CategoryBadge';
import EventArtwork from '../components/EventArtwork';
import { api, type Booking } from '../lib/api';
import { formatDateTime, formatPrice } from '../lib/format';

export default function BookingConfirmationPage() {
  const { id } = useParams();
  const [booking, setBooking] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    void api.myBookings()
      .then(({ bookings }) => {
        if (!active) return;
        const found = bookings.find((item) => item.id === Number(id));
        if (found) setBooking(found);
        else setError('This ticket could not be found in your account.');
      })
      .catch((caught: unknown) => {
        if (active) setError(caught instanceof Error ? caught.message : 'Could not load this ticket');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, [id]);

  if (loading) return <p className="card mx-auto max-w-4xl" role="status">Loading your ticket…</p>;
  if (error || !booking) return <p className="card mx-auto max-w-4xl" role="alert">{error ?? 'Ticket unavailable.'}</p>;

  const ticketCode = `TICKETBOX-${booking.event.eventCode}-${booking.id}`;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="text-center">
<<<<<<< HEAD
        <span className="party-popper mx-auto grid h-16 w-16 place-items-center rounded-full bg-ink-200 text-4xl text-ink-800 ring-1 ring-brand-300/60" role="img" aria-label="Party popper">
          🎉
        </span>
        <p className="mt-4 eyebrow text-ink-700 dark:text-ink-300">BOOKING CONFIRMED</p>
=======
        <span className="party-popper mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand-100 text-4xl text-brand-700 ring-1 ring-brand-300/60" role="img" aria-label="Party popper">
          🎉
        </span>
        <p className="mt-4 eyebrow text-brand-600 dark:text-brand-300">BOOKING CONFIRMED</p>
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
        <h1 className="mt-1 font-display text-3xl sm:text-4xl">You’re going!</h1>
        <p className="mt-2 text-sm text-ink-500 dark:text-ink-300">Your ticket is ready. Keep the QR code handy at the venue.</p>
      </div>
      <article id="print-ticket" className="ticket-frame overflow-hidden rounded-2xl">
        <div className="grid md:grid-cols-[1fr_15rem]">
          <div>
            <EventArtwork category={booking.event.category} title={booking.event.name} className="h-48 sm:h-56" />
            <div className="space-y-5 p-5 sm:p-7">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-display text-2xl">{booking.event.name}</h2>
                <CategoryBadge category={booking.event.category} />
              </div>
              <p className="text-sm text-ink-500 dark:text-ink-300">{booking.event.venue} · {formatDateTime(booking.event.startsAt)}</p>
              <div className="grid gap-4 border-t border-dashed border-ink-300 pt-5 dark:border-ink-600 sm:grid-cols-3">
<<<<<<< HEAD
                <div><p className="eyebrow text-ink-600 dark:text-ink-300">Seats</p><p className="mt-1 font-semibold">{booking.seats.length ? booking.seats.join(', ') : `${booking.tickets} ticket${booking.tickets === 1 ? '' : 's'}`}</p></div>
                <div><p className="eyebrow text-ink-600 dark:text-ink-300">Booking ID</p><p className="mt-1 font-mono font-semibold">#{booking.id}</p></div>
                <div><p className="eyebrow text-ink-600 dark:text-ink-300">Total</p><p className="mt-1 font-display text-xl">{formatPrice(booking.totalPrice)}</p></div>
              </div>
              <p className="text-xs text-ink-600 dark:text-ink-300">
=======
                <div><p className="eyebrow text-ink-400">Seats</p><p className="mt-1 font-semibold">{booking.seats.length ? booking.seats.join(', ') : `${booking.tickets} ticket${booking.tickets === 1 ? '' : 's'}`}</p></div>
                <div><p className="eyebrow text-ink-400">Booking ID</p><p className="mt-1 font-mono font-semibold">#{booking.id}</p></div>
                <div><p className="eyebrow text-ink-400">Total</p><p className="mt-1 font-display text-xl">{formatPrice(booking.totalPrice)}</p></div>
              </div>
              <p className="text-xs text-ink-400">
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
                Demo payment option: {booking.paymentMethod === 'demo_upi' ? 'UPI' : booking.paymentMethod === 'demo_at_venue' ? 'Pay at venue' : 'Card'} · no payment was processed.
              </p>
            </div>
          </div>
          <div className="ticket-perforation ticket-perforation-side flex flex-col items-center justify-center gap-4 bg-ink-50 p-6 text-center dark:bg-ink-900">
            <QRCodeSVG value={ticketCode} size={144} level="M" includeMargin aria-label={`Ticket QR code: ${ticketCode}`} />
            <div>
<<<<<<< HEAD
              <p className="eyebrow text-ink-600 dark:text-ink-300">Scan at entry</p>
=======
              <p className="eyebrow text-ink-400">Scan at entry</p>
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
              <p className="mt-1 max-w-[12rem] break-all font-mono text-[10px] text-ink-500 dark:text-ink-300">{ticketCode}</p>
            </div>
          </div>
        </div>
      </article>
      <div className="flex flex-wrap justify-center gap-3">
        <button type="button" className="btn-primary" onClick={() => window.print()}>Print / save ticket</button>
        <Link to="/bookings" className="btn-outline">View all bookings</Link>
        <Link to="/events" className="btn-ghost">Explore more events</Link>
      </div>
    </div>
  );
}
