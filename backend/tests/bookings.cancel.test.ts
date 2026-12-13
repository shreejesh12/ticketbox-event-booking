import db from '../src/db';
import { api, auth, createEventOrFail, pastIso, registerAdmin, registerUser, resetDb } from './helpers';

let adminToken: string;

beforeEach(async () => {
  resetDb();
  const admin = await registerAdmin();
  adminToken = admin.token;
});

const book = (eventId: number, tickets: number, token: string) =>
  api().post(`/api/events/${eventId}/book`).set(...auth(token)).send({ tickets });

const cancel = (bookingId: number, token: string) =>
  api().post(`/api/bookings/${bookingId}/cancel`).set(...auth(token));

describe('POST /api/bookings/:id/cancel', () => {
  it('cancels the booking and returns the seats', async () => {
    const user = await registerUser();
    const event = await createEventOrFail(adminToken, { seatsAvailable: 10 });
    const booking = (await book(event.id, 3, user.token).expect(201)).body.booking;

    const response = await cancel(booking.id, user.token).expect(200);

    expect(response.body.booking.status).toBe('cancelled');

    const after = await api().get(`/api/events/${event.id}`).set(...auth(user.token)).expect(200);
    expect(after.body.event.seatsAvailable).toBe(10);
  });

  it('releases assigned seats so another customer can book them', async () => {
    const user = await registerUser();
    const event = await createEventOrFail(adminToken, { seatsAvailable: 10 });
    const booking = (
      await api()
        .post(`/api/events/${event.id}/book`)
        .set(...auth(user.token))
        .send({ tickets: 1, seats: ['A1'] })
        .expect(201)
    ).body.booking;

    await cancel(booking.id, user.token).expect(200);
    const unavailable = await api().get(`/api/events/${event.id}/seats`).expect(200);
    expect(unavailable.body.seats).toEqual([]);

    const replacement = await registerUser();
    await api()
      .post(`/api/events/${event.id}/book`)
      .set(...auth(replacement.token))
      .send({ tickets: 1, seats: ['A1'] })
      .expect(201);
  });

  it('refuses a user who did not make the booking', async () => {
    const owner = await registerUser();
    const other = await registerUser();
    const event = await createEventOrFail(adminToken, { seatsAvailable: 10 });
    const booking = (await book(event.id, 2, owner.token).expect(201)).body.booking;

    const response = await cancel(booking.id, other.token).expect(403);
    expect(response.body.error).toMatch(/only the person/i);

    const stored = db.prepare('SELECT status FROM bookings WHERE id = ?').get(booking.id) as { status: string };
    expect(stored.status).toBe('confirmed');

    const after = await api().get(`/api/events/${event.id}`).set(...auth(owner.token)).expect(200);
    expect(after.body.event.seatsAvailable).toBe(8);
  });

  it('refuses a second cancel and does not return the seats twice', async () => {
    const user = await registerUser();
    const event = await createEventOrFail(adminToken, { seatsAvailable: 10 });
    const booking = (await book(event.id, 2, user.token).expect(201)).body.booking;

    await cancel(booking.id, user.token).expect(200);
    const response = await cancel(booking.id, user.token).expect(400);

    expect(response.body.error).toMatch(/already been cancelled/i);

    const after = await api().get(`/api/events/${event.id}`).set(...auth(user.token)).expect(200);
    expect(after.body.event.seatsAvailable).toBe(10);
  });

  it('refuses to cancel once the event has started', async () => {
    const user = await registerUser();
    const event = await createEventOrFail(adminToken, { seatsAvailable: 10 });
    const booking = (await book(event.id, 2, user.token).expect(201)).body.booking;

    db.prepare('UPDATE events SET starts_at = ? WHERE id = ?').run(pastIso(1), event.id);

    const response = await cancel(booking.id, user.token).expect(400);
    expect(response.body.error).toMatch(/already started/i);
  });

  it('returns 404 for a booking that does not exist', async () => {
    const user = await registerUser();
    await cancel(9999, user.token).expect(404);
  });

  it('requires a token', async () => {
    await api().post('/api/bookings/1/cancel').expect(401);
  });
});
