import { api, auth, createEventOrFail, eventPayload, registerAdmin, registerUser, resetDb } from './helpers';

let adminToken: string;

beforeEach(async () => {
  resetDb();
  const admin = await registerAdmin();
  adminToken = admin.token;
});

describe('error responses', () => {
  it('always answers with an error message in the same shape', async () => {
    const user = await registerUser();
    const event = await createEventOrFail(adminToken, { seatsAvailable: 2 });

    const responses = await Promise.all([
      api().post('/api/auth/register').send({ email: 'nope' }),
      api().get('/api/bookings/me'),
      api().post('/api/events').set(...auth(user.token)).send(eventPayload()),
      api().get('/api/events/9999').set(...auth(user.token)),
      api().post(`/api/events/${event.id}/book`).set(...auth(user.token)).send({ tickets: 99 }),
      api().get('/api/does-not-exist'),
    ]);

    for (const response of responses) {
      expect([400, 401, 403, 404]).toContain(response.status);
      expect(response.body).toEqual({ error: expect.any(String) });
      expect(response.body.error.length).toBeGreaterThan(0);
    }
  });

  it('answers 400 for a body that is not valid JSON', async () => {
    const response = await api()
      .post('/api/auth/login')
      .set('Content-Type', 'application/json')
      .send('{"email": ');

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: expect.any(String) });
  });
});
