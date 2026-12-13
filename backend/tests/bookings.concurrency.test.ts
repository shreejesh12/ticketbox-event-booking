import { api, auth, createEventOrFail, registerAdmin, registerUser, resetDb } from './helpers';

let adminToken: string;

beforeEach(async () => {
  resetDb();
  const admin = await registerAdmin();
  adminToken = admin.token;
});

describe('the last seat', () => {
  it('cannot be sold twice when two people try at the same time', async () => {
    const first = await registerUser();
    const second = await registerUser();
    const event = await createEventOrFail(adminToken, { seatsAvailable: 1 });

    const attempts = await Promise.all([
      api().post(`/api/events/${event.id}/book`).set(...auth(first.token)).send({ tickets: 1 }),
      api().post(`/api/events/${event.id}/book`).set(...auth(second.token)).send({ tickets: 1 }),
    ]);

    const statuses = attempts.map((attempt) => attempt.status).sort();
    expect(statuses).toEqual([201, 400]);

    const after = await api().get(`/api/events/${event.id}`).set(...auth(first.token)).expect(200);
    expect(after.body.event.seatsAvailable).toBe(0);
  });

  it('never lets seats go negative over many attempts', async () => {
    const user = await registerUser();
    const event = await createEventOrFail(adminToken, { seatsAvailable: 3 });

    const attempts = await Promise.all(
      Array.from({ length: 6 }, () =>
        api().post(`/api/events/${event.id}/book`).set(...auth(user.token)).send({ tickets: 1 }),
      ),
    );

    const created = attempts.filter((attempt) => attempt.status === 201);
    expect(created).toHaveLength(3);

    const after = await api().get(`/api/events/${event.id}`).set(...auth(user.token)).expect(200);
    expect(after.body.event.seatsAvailable).toBe(0);
  });
});
