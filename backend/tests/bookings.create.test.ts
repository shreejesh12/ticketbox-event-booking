import db from '../src/db';
import { api, auth, createEventOrFail, futureIso, pastIso, registerAdmin, registerUser, resetDb } from './helpers';

let adminToken: string;
let userToken: string;

beforeEach(async () => {
  resetDb();
  const admin = await registerAdmin();
  const user = await registerUser();
  adminToken = admin.token;
  userToken = user.token;
});

const book = (eventId: number, tickets: unknown, token = userToken) =>
  api().post(`/api/events/${eventId}/book`).set(...auth(token)).send({ tickets });

describe('POST /api/events/:id/book', () => {
  it('books tickets and takes them out of the seats available', async () => {
    const event = await createEventOrFail(adminToken, { seatsAvailable: 10 });

    const response = await book(event.id, 2).expect(201);

    expect(response.body.booking).toMatchObject({ eventId: event.id, tickets: 2, status: 'confirmed' });
    expect(response.body.booking.event.name).toBe(event.name);

    const after = await api().get(`/api/events/${event.id}`).set(...auth(userToken)).expect(200);
    expect(after.body.event.seatsAvailable).toBe(8);
  });

  it('stores the full booking record with the total price at booking time', async () => {
    const event = await createEventOrFail(adminToken, { price: 750, seatsAvailable: 10 });

    const response = await book(event.id, 3).expect(201);
    const booking = response.body.booking;

    expect(booking).toMatchObject({
      eventId: event.id,
      tickets: 3,
      totalPrice: 2250,
      status: 'confirmed',
    });
    expect(booking.userId).toEqual(expect.any(Number));
    expect(new Date(booking.bookedAt).toString()).not.toBe('Invalid Date');
  });

  it('stores the selected demo payment option and rejects real or unknown methods', async () => {
    const event = await createEventOrFail(adminToken, { seatsAvailable: 4 });

    const response = await api()
      .post(`/api/events/${event.id}/book`)
      .set(...auth(userToken))
      .send({ tickets: 1, paymentMethod: 'demo_upi' })
      .expect(201);
    expect(response.body.booking.paymentMethod).toBe('demo_upi');

    await api()
      .post(`/api/events/${event.id}/book`)
      .set(...auth(userToken))
      .send({ tickets: 1, paymentMethod: 'card' })
      .expect(400);
  });

  it('rejects assigned seats for sports and other quantity-based events', async () => {
    const event = await createEventOrFail(adminToken, { category: 'sports', seatsAvailable: 4 });

    const response = await api()
      .post(`/api/events/${event.id}/book`)
      .set(...auth(userToken))
      .send({ tickets: 1, seats: ['A1'] })
      .expect(400);

    expect(response.body.error).toMatch(/ticket quantities/i);
  });

  it('reserves the chosen seats and returns them with the booking', async () => {
    const event = await createEventOrFail(adminToken, { seatsAvailable: 10 });

    const response = await api()
      .post(`/api/events/${event.id}/book`)
      .set(...auth(userToken))
      .send({ tickets: 2, seats: ['A1', 'B2'] })
      .expect(201);

    expect(response.body.booking.seats).toEqual(['A1', 'B2']);
    const unavailable = await api().get(`/api/events/${event.id}/seats`).expect(200);
    expect(unavailable.body.seats).toEqual(['A1', 'B2']);
  });

  it('rejects duplicate or malformed seat selections without booking', async () => {
    const event = await createEventOrFail(adminToken, { seatsAvailable: 10 });

    await api()
      .post(`/api/events/${event.id}/book`)
      .set(...auth(userToken))
      .send({ tickets: 2, seats: ['A1', 'A1'] })
      .expect(400);
    await api()
      .post(`/api/events/${event.id}/book`)
      .set(...auth(userToken))
      .send({ tickets: 1, seats: ['Z99'] })
      .expect(400);

    const after = await api().get(`/api/events/${event.id}`).expect(200);
    expect(after.body.event.seatsAvailable).toBe(10);
  });

  it('does not let another booking claim a seat already taken', async () => {
    const event = await createEventOrFail(adminToken, { seatsAvailable: 10 });
    const other = await registerUser();

    await api()
      .post(`/api/events/${event.id}/book`)
      .set(...auth(userToken))
      .send({ tickets: 1, seats: ['A1'] })
      .expect(201);
    const response = await api()
      .post(`/api/events/${event.id}/book`)
      .set(...auth(other.token))
      .send({ tickets: 1, seats: ['A1'] })
      .expect(400);

    expect(response.body.error).toMatch(/no longer available/i);
  });

  it('rejects more tickets than are available and leaves the seats alone', async () => {
    const event = await createEventOrFail(adminToken, { seatsAvailable: 3 });

    const response = await book(event.id, 4).expect(400);

    expect(response.body.error).toMatch(/only 3 tickets/i);

    const after = await api().get(`/api/events/${event.id}`).set(...auth(userToken)).expect(200);
    expect(after.body.event.seatsAvailable).toBe(3);
  });

  it('rejects zero tickets', async () => {
    const event = await createEventOrFail(adminToken, { seatsAvailable: 3 });
    await book(event.id, 0).expect(400);

    const after = await api().get(`/api/events/${event.id}`).set(...auth(userToken)).expect(200);
    expect(after.body.event.seatsAvailable).toBe(3);
  });

  it('rejects a negative ticket count', async () => {
    const event = await createEventOrFail(adminToken, { seatsAvailable: 3 });
    await book(event.id, -2).expect(400);
  });

  it('rejects a fractional ticket count', async () => {
    const event = await createEventOrFail(adminToken, { seatsAvailable: 3 });
    await book(event.id, 1.5).expect(400);
  });

  it('rejects a ticket count that is not a number', async () => {
    const event = await createEventOrFail(adminToken, { seatsAvailable: 3 });
    await book(event.id, '2').expect(400);
  });

  it('allows booking exactly the seats that are left', async () => {
    const event = await createEventOrFail(adminToken, { seatsAvailable: 4 });

    await book(event.id, 4).expect(201);

    const after = await api().get(`/api/events/${event.id}`).set(...auth(userToken)).expect(200);
    expect(after.body.event.seatsAvailable).toBe(0);
  });

  it('rejects a sold-out event', async () => {
    const event = await createEventOrFail(adminToken, { seatsAvailable: 1 });
    await book(event.id, 1).expect(201);

    const response = await book(event.id, 1).expect(400);
    expect(response.body.error).toMatch(/only 0 tickets/i);
  });

  it('rejects an event that has already started', async () => {
    const event = await createEventOrFail(adminToken);
    db.prepare('UPDATE events SET starts_at = ? WHERE id = ?').run(pastIso(1), event.id);

    const response = await book(event.id, 1).expect(400);
    expect(response.body.error).toMatch(/already started/i);
  });

  it('returns 404 for an event that does not exist', async () => {
    await book(9999, 1).expect(404);
  });

  it('requires a token', async () => {
    const event = await createEventOrFail(adminToken, { seatsAvailable: 5 });
    await api().post(`/api/events/${event.id}/book`).send({ tickets: 1 }).expect(401);
  });

  it('keeps the original total price when the event price changes later', async () => {
    const event = await createEventOrFail(adminToken, { price: 500, seatsAvailable: 10 });
    const response = await book(event.id, 2).expect(201);

    await api().put(`/api/events/${event.id}`).set(...auth(adminToken)).send({ price: 900 }).expect(200);

    const mine = await api().get('/api/bookings/me').set(...auth(userToken)).expect(200);
    expect(mine.body.bookings[0].totalPrice).toBe(1000);
    expect(response.body.booking.totalPrice).toBe(1000);
  });

  it('lets two different users book the same event', async () => {
    const event = await createEventOrFail(adminToken, { seatsAvailable: 5 });
    const other = await registerUser();

    await book(event.id, 2).expect(201);
    await book(event.id, 2, other.token).expect(201);

    const after = await api().get(`/api/events/${event.id}`).set(...auth(userToken)).expect(200);
    expect(after.body.event.seatsAvailable).toBe(1);
  });

  it('accepts a booking for an event that starts in a couple of hours', async () => {
    const soon = new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString();
    const event = await createEventOrFail(adminToken, { startsAt: soon });
    await book(event.id, 1).expect(201);
  });
});
