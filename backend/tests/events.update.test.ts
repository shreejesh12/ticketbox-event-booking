import db from '../src/db';
import { api, auth, createEventOrFail, eventPayload, registerAdmin, registerUser, resetDb, uniqueCode } from './helpers';

beforeEach(() => resetDb());

describe('PUT /api/events/:id', () => {
  it('lets an admin update an event', async () => {
    const admin = await registerAdmin();
    const event = await createEventOrFail(admin.token, { name: 'Old Name' });

    const response = await api()
      .put(`/api/events/${event.id}`)
      .set(...auth(admin.token))
      .send({ name: 'New Name', price: 750 })
      .expect(200);

    expect(response.body.event).toMatchObject({ id: event.id, name: 'New Name', price: 750 });
    expect(response.body.event.eventCode).toBe(event.eventCode);
  });

  it('refuses a normal user', async () => {
    const admin = await registerAdmin();
    const user = await registerUser();
    const event = await createEventOrFail(admin.token);

    const response = await api()
      .put(`/api/events/${event.id}`)
      .set(...auth(user.token))
      .send({ name: 'Hijacked' })
      .expect(403);

    expect(response.body.error).toMatch(/admin/i);
  });

  it('rejects a code that belongs to another event and leaves the event unchanged', async () => {
    const admin = await registerAdmin();
    const first = await createEventOrFail(admin.token, { eventCode: uniqueCode('FIRST') });
    const second = await createEventOrFail(admin.token, { eventCode: uniqueCode('SECOND') });

    const response = await api()
      .put(`/api/events/${second.id}`)
      .set(...auth(admin.token))
      .send({ eventCode: first.eventCode, name: 'Renamed' })
      .expect(409);

    expect(response.body.error).toMatch(/already exists/i);

    const stored = db.prepare('SELECT event_code, name FROM events WHERE id = ?').get(second.id);
    expect(stored).toEqual({ event_code: second.eventCode, name: second.name });
  });

  it('allows an event to keep its own code', async () => {
    const admin = await registerAdmin();
    const event = await createEventOrFail(admin.token);

    const response = await api()
      .put(`/api/events/${event.id}`)
      .set(...auth(admin.token))
      .send({ eventCode: event.eventCode, name: 'Same Code New Name' })
      .expect(200);

    expect(response.body.event.name).toBe('Same Code New Name');
  });

  it('returns 404 for an id that does not exist', async () => {
    const admin = await registerAdmin();
    await api().put('/api/events/9999').set(...auth(admin.token)).send({ name: 'Ghost' }).expect(404);
  });

  it('rejects a normal user before it looks at the body', async () => {
    const admin = await registerAdmin();
    const user = await registerUser();
    const event = await createEventOrFail(admin.token);

    await api()
      .put(`/api/events/${event.id}`)
      .set(...auth(user.token))
      .send({ price: -5 })
      .expect(403);
  });

  it('validates the updated price', async () => {
    const admin = await registerAdmin();
    const event = await createEventOrFail(admin.token);

    await api().put(`/api/events/${event.id}`).set(...auth(admin.token)).send({ price: -1 }).expect(400);
  });

  it('keeps untouched fields as they were', async () => {
    const admin = await registerAdmin();
    const event = await createEventOrFail(admin.token, { venue: 'Delhi Stadium', category: 'sports' });

    const response = await api()
      .put(`/api/events/${event.id}`)
      .set(...auth(admin.token))
      .send({ price: 999 })
      .expect(200);

    expect(response.body.event).toMatchObject({ venue: 'Delhi Stadium', category: 'sports', price: 999 });
  });
});
