import db from '../src/db';
import { api, createEventOrFail, futureIso, pastIso, registerAdmin, resetDb } from './helpers';

beforeEach(() => resetDb());

describe('GET /api/events', () => {
  it('returns upcoming events only', async () => {
    const admin = await registerAdmin();
    const past = await createEventOrFail(admin.token, { name: 'Past Show' });
    db.prepare('UPDATE events SET starts_at = ? WHERE id = ?').run(pastIso(3), past.id);
    await createEventOrFail(admin.token, { name: 'Future Show', startsAt: futureIso(5) });

    const response = await api().get('/api/events').expect(200);

    expect(response.body.events).toHaveLength(1);
    expect(response.body.events[0].name).toBe('Future Show');
  });

  it('orders events by start time', async () => {
    const admin = await registerAdmin();
    await createEventOrFail(admin.token, { name: 'Later', startsAt: futureIso(20) });
    await createEventOrFail(admin.token, { name: 'Sooner', startsAt: futureIso(2) });

    const response = await api().get('/api/events').expect(200);

    expect(response.body.events.map((event: { name: string }) => event.name)).toEqual(['Sooner', 'Later']);
  });

  it('is available without signing in', async () => {
    const admin = await registerAdmin();
    await createEventOrFail(admin.token);
    await api().get('/api/events').expect(200);
  });

  it('returns an empty array when there is nothing upcoming', async () => {
    const admin = await registerAdmin();
    const response = await api().get('/api/events').expect(200);
    expect(response.body.events).toEqual([]);
  });

  it('returns event details without signing in', async () => {
    const admin = await registerAdmin();
    const event = await createEventOrFail(admin.token);

    const response = await api().get(`/api/events/${event.id}`).expect(200);

    expect(response.body.event.id).toBe(event.id);
  });
});
