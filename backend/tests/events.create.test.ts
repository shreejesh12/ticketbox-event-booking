import db from '../src/db';
import { pastIso, api, auth, createEvent, eventPayload, futureIso, registerAdmin, registerUser, resetDb, uniqueCode } from './helpers';

beforeEach(() => resetDb());

describe('POST /api/events', () => {
  it('lets an admin create an event', async () => {
    const admin = await registerAdmin();
    const payload = eventPayload({ eventCode: 'ROCK-2026', name: 'Rock Night', seatsAvailable: 120 });

    const response = await api().post('/api/events').set(...auth(admin.token)).send(payload).expect(201);

    expect(response.body.event).toMatchObject({
      eventCode: 'ROCK-2026',
      name: 'Rock Night',
      venue: 'Mumbai Arena',
      category: 'concert',
      price: 500,
      seatsAvailable: 120,
    });
    expect(response.body.event.id).toEqual(expect.any(Number));
    expect(response.body.event.startsAt).toBe(payload.startsAt);
  });

  it('refuses a normal user', async () => {
    const user = await registerUser();
    const response = await createEvent(user.token);

    expect(response.status).toBe(403);
    expect(response.body.error).toMatch(/admin/i);
  });

  it('refuses a caller with no token', async () => {
    await api().post('/api/events').send(eventPayload()).expect(401);
  });

  it('rejects a missing required field and stores nothing', async () => {
    const admin = await registerAdmin();
    const payload = eventPayload();
    delete (payload as Record<string, unknown>).name;

    const response = await api().post('/api/events').set(...auth(admin.token)).send(payload).expect(400);

    expect(response.body.error).toMatch(/name/i);
    expect(db.prepare('SELECT COUNT(*) AS count FROM events').get()).toEqual({ count: 0 });
  });

  it('rejects an invalid start date', async () => {
    const admin = await registerAdmin();
    const response = await createEvent(admin.token, { startsAt: 'not-a-date' });

    expect(response.status).toBe(400);
  });

  it('rejects a duplicate event code with a clear message', async () => {
    const admin = await registerAdmin();
    const code = uniqueCode('DUPE');
    const created = await createEvent(admin.token, { eventCode: code });
    expect(created.status).toBe(201);

    const response = await createEvent(admin.token, { eventCode: code.toLowerCase(), name: 'Second Night' });

    expect(response.status).toBe(409);
    expect(response.body.error).toMatch(new RegExp(code, 'i'));
    expect(db.prepare('SELECT COUNT(*) AS count FROM events').get()).toEqual({ count: 1 });
  });

  it('rejects a negative price', async () => {
    const admin = await registerAdmin();
    const response = await createEvent(admin.token, { price: -10 });
    expect(response.status).toBe(400);
  });

  it('rejects a fractional seat count', async () => {
    const admin = await registerAdmin();
    const response = await createEvent(admin.token, { seatsAvailable: 10.5 });
    expect(response.status).toBe(400);
  });

  it('defaults the category when none is given', async () => {
    const admin = await registerAdmin();
    const payload = eventPayload();
    delete (payload as Record<string, unknown>).category;

    const response = await api().post('/api/events').set(...auth(admin.token)).send(payload).expect(201);
    expect(response.body.event.category).toBe('other');
  });

  it('accepts an event that starts in the future only', async () => {
    const admin = await registerAdmin();
    const response = await createEvent(admin.token, { startsAt: futureIso(1) });
    expect(response.status).toBe(201);
  });

  it('links a real movie screening to its TMDb movie ID', async () => {
    const admin = await registerAdmin();
    const createdResponse = await createEvent(admin.token, { category: 'movie' });
    const screeningId = createdResponse.body.event.id as number;

    const updateResponse = await api()
      .put(`/api/events/${screeningId}`)
      .set(...auth(admin.token))
      .send({ movieId: 603 })
      .expect(200);
    expect(updateResponse.body.event.movieId).toBe(603);
  });
  it('rejects creation in the past with a clear error', async () => {
    const admin = await registerAdmin();
    await api().post('/api/events').set(...auth(admin.token)).send(eventPayload({ startsAt: pastIso(1) }))
      .expect(400, { error: 'Start date and time must be in the future' });
  });
});
