import { api, auth, createEventOrFail, registerAdmin, registerUser, resetDb } from './helpers';

let adminToken: string;

beforeEach(async () => {
  resetDb();
  const admin = await registerAdmin();
  adminToken = admin.token;
});

const addSeats = (eventId: number, seats: unknown, token = adminToken) =>
  api().post(`/api/events/${eventId}/add-seats`).set(...auth(token)).send({ seats });

describe('POST /api/events/:id/add-seats', () => {
  it('lets an admin add seats', async () => {
    const event = await createEventOrFail(adminToken, { seatsAvailable: 20 });

    const response = await addSeats(event.id, 50).expect(200);

    expect(response.body.event.seatsAvailable).toBe(70);
  });

  it('refuses a normal user', async () => {
    const user = await registerUser();
    const event = await createEventOrFail(adminToken, { seatsAvailable: 20 });

    await addSeats(event.id, 10, user.token).expect(403);
  });

  it('rejects zero seats', async () => {
    const event = await createEventOrFail(adminToken, { seatsAvailable: 20 });
    await addSeats(event.id, 0).expect(400);
  });

  it('rejects a negative seat count', async () => {
    const event = await createEventOrFail(adminToken, { seatsAvailable: 20 });
    await addSeats(event.id, -5).expect(400);
  });

  it('returns 404 for an event that does not exist', async () => {
    await addSeats(9999, 5).expect(404);
  });
});
