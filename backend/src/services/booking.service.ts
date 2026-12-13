import db from '../db';
import { badRequest, forbidden, notFound } from '../errors';
import type { BookingRecord, BookingStatus, BookingWithEvent } from '../types';
import { findEventRow, toEvent } from './event.service';

interface BookingRow {
  id: number;
  user_id: number;
  event_id: number;
  tickets: number;
  total_price: number;
  booked_at: string;
  status: BookingStatus;
  payment_method: string;
}

interface BookingSeatRow {
  seat_number: string;
}

const SEATED_CATEGORIES = new Set(['movie', 'concert', 'theatre']);

function toBooking(row: BookingRow): BookingRecord {
  const seatRows = db
    .prepare('SELECT seat_number FROM booking_seats WHERE booking_id = ? ORDER BY seat_number')
    .all(row.id) as BookingSeatRow[];

  return {
    id: row.id,
    userId: row.user_id,
    eventId: row.event_id,
    tickets: row.tickets,
    totalPrice: row.total_price,
    bookedAt: row.booked_at,
    status: row.status,
    seats: seatRows.map((seat) => seat.seat_number),
    paymentMethod: row.payment_method,
  };
}

function roundMoney(value: number): number {
  return Math.round(value * 100) / 100;
}

function withEvent(row: BookingRow): BookingWithEvent {
  const event = findEventRow(row.event_id, true);
  const booking = toBooking(row);

  if (!event) {
    return { ...booking,     event: { id: 0, eventCode: '', name: 'Event removed', venue: '', category: '', startsAt: '', price: 0 } };
  }

  const summary = toEvent(event);

  return {
    ...booking,
    event: {
      id: summary.id,
      eventCode: summary.eventCode,
      name: summary.name,
      venue: summary.venue,
      category: summary.category,
      startsAt: summary.startsAt,
      price: summary.price,
    },
  };
}

function findBookingRow(id: number): BookingRow | undefined {
  return db.prepare('SELECT * FROM bookings WHERE id = ?').get(id) as BookingRow | undefined;
}

function parseTickets(value: unknown): number {
  if (typeof value !== 'number' || !Number.isInteger(value) || value < 1) {
    throw badRequest('Tickets must be a whole number of at least 1');
  }
  return value;
}

function parseSeats(value: unknown, tickets: number): string[] | undefined {
  if (value === undefined) return undefined;
  if (!Array.isArray(value) || value.length !== tickets) {
    throw badRequest('Choose one seat for each ticket');
  }

  const seats = value.map((seat) => (typeof seat === 'string' ? seat.trim().toUpperCase() : ''));
  if (seats.some((seat) => !/^[A-J](?:[1-9]|1[0-2])$/.test(seat)) || new Set(seats).size !== seats.length) {
    throw badRequest('Choose valid, unique seats from the seat map');
  }

  return seats;
}

function parsePaymentMethod(value: unknown): string {
  if (value === undefined) return 'demo_card';
  if (value === 'demo_card' || value === 'demo_upi' || value === 'demo_at_venue') return value;
  throw badRequest('Choose one of the available demo payment options');
}

export function listUnavailableSeats(eventId: number): string[] {
  if (!findEventRow(eventId)) {
    throw notFound('Event not found');
  }

  const rows = db
    .prepare('SELECT seat_number FROM booking_seats WHERE event_id = ? AND active = 1 ORDER BY seat_number')
    .all(eventId) as BookingSeatRow[];
  return rows.map((row) => row.seat_number);
}

/**
 * Books tickets for a user. The seat check, the decrement and the booking insert
 * run inside one transaction so two people cannot take the same last seat.
 */
export const bookTickets = db.transaction(
  (userId: number, eventId: number, rawTickets: unknown, rawSeats?: unknown, rawPaymentMethod?: unknown): BookingWithEvent => {
    const tickets = parseTickets(rawTickets);
    const seats = parseSeats(rawSeats, tickets);
    const paymentMethod = parsePaymentMethod(rawPaymentMethod);
    const event = findEventRow(eventId);

    if (!event) {
      throw notFound('Event not found');
    }
    if (seats && !SEATED_CATEGORIES.has(event.category.toLowerCase())) {
      throw badRequest('This event uses ticket quantities, not assigned seats');
    }

    if (new Date(event.starts_at).getTime() <= Date.now()) {
      throw badRequest('This event has already started and can no longer be booked');
    }

    if (event.seats_available < tickets) {
      throw badRequest(
        `Only ${event.seats_available} ticket${event.seats_available === 1 ? '' : 's'} left for this event`,
      );
    }

    if (seats) {
      const occupied = new Set(listUnavailableSeats(eventId));
      const unavailable = seats.find((seat) => occupied.has(seat));
      if (unavailable) {
        throw badRequest(`Seat ${unavailable} is no longer available`);
      }
    }

    const totalPrice = roundMoney(event.price * tickets);
    const bookedAt = new Date().toISOString();

    db.prepare('UPDATE events SET seats_available = seats_available - ? WHERE id = ?').run(tickets, eventId);

    const result = db
      .prepare(
        `INSERT INTO bookings (user_id, event_id, tickets, total_price, booked_at, status, payment_method)
       VALUES (?, ?, ?, ?, ?, 'confirmed', ?)`,
      )
      .run(userId, eventId, tickets, totalPrice, bookedAt, paymentMethod);

    if (seats) {
      const insertSeat = db.prepare(
        'INSERT INTO booking_seats (booking_id, event_id, seat_number) VALUES (?, ?, ?)',
      );
      for (const seat of seats) {
        insertSeat.run(Number(result.lastInsertRowid), eventId, seat);
      }
    }

    return withEvent(findBookingRow(Number(result.lastInsertRowid)) as BookingRow);
  },
);

export function listBookingsForUser(userId: number): BookingWithEvent[] {
  const rows = db
    .prepare('SELECT * FROM bookings WHERE user_id = ? ORDER BY booked_at DESC')
    .all(userId) as BookingRow[];

  return rows.map(withEvent);
}

/**
 * Cancels a booking and returns its seats. Owner check, status check, seat return
 * and the status change all happen in one transaction, so a double cancel cannot
 * hand the seats back twice.
 */
export const cancelBooking = db.transaction((userId: number, bookingId: number): BookingWithEvent => {
  const booking = findBookingRow(bookingId);

  if (!booking) {
    throw notFound('Booking not found');
  }

  if (booking.user_id !== userId) {
    throw forbidden('Only the person who made this booking can cancel it');
  }

  if (booking.status === 'cancelled') {
    throw badRequest('This booking has already been cancelled');
  }

  const event = findEventRow(booking.event_id, true);

  if (!event) {
    throw notFound('The event for this booking no longer exists');
  }

  if (new Date(event.starts_at).getTime() <= Date.now()) {
    throw badRequest('This event has already started, so the booking can no longer be cancelled');
  }

  db.prepare("UPDATE bookings SET status = 'cancelled' WHERE id = ?").run(bookingId);
  db.prepare('UPDATE booking_seats SET active = 0 WHERE booking_id = ?').run(bookingId);
  db.prepare('UPDATE events SET seats_available = seats_available + ? WHERE id = ?').run(
    booking.tickets,
    booking.event_id,
  );

  return withEvent(findBookingRow(bookingId) as BookingRow);
});
