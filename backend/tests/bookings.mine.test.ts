import { api, auth, createEventOrFail, registerAdmin, registerUser, resetDb } from './helpers';

let adminToken: string;

beforeEach(async () => {
  resetDb();
  const admin = await registerAdmin();
  adminToken = admin.token;
});

const book = (eventId: number, tickets: number, token: string) =>
  api().post(`/api/events/${eventId}/book`).set(...auth(token)).send({ tickets });

describe('GET /api/bookings/me', () => {
  it('returns only the callers own bookings', async () => {
    const first = await registerUser();
    const second = await registerUser();
    const event = await createEventOrFail(adminToken, { seatsAvailable: 20 });

    await book(event.id, 2, first.token).expect(201);
    await book(event.id, 1, second.token).expect(201);

    const mine = await api().get('/api/bookings/me').set(...auth(first.token)).expect(200);

    expect(mine.body.bookings).toHaveLength(1);
    expect(mine.body.bookings[0]).toMatchObject({ tickets: 2, userId: first.user.id });
    expect(mine.body.bookings[0].event).toMatchObject({ id: event.id, name: event.name });
  });

  it('returns an empty array when the user has none', async () => {
    const user = await registerUser();
    const response = await api().get('/api/bookings/me').set(...auth(user.token)).expect(200);

    expect(response.body.bookings).toEqual([]);
  });

  it('requires a token', async () => {
    await api().get('/api/bookings/me').expect(401);
  });
});
