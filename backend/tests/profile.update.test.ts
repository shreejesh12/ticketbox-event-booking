import db, { applyMigrations } from '../src/db';
import { api, auth, registerUser, resetDb } from './helpers';

beforeEach(() => resetDb());

describe('PATCH /api/auth/me', () => {
  it('can safely reapply migrations', () => {
    expect(() => applyMigrations()).not.toThrow();
    const phoneColumns = db.prepare('PRAGMA table_info(users)').all() as Array<{ name: string }>;
    expect(phoneColumns.filter((column) => column.name === 'phone')).toHaveLength(1);
    const eventColumns = db.prepare('PRAGMA table_info(events)').all() as Array<{ name: string }>;
    expect(eventColumns.some((column) => column.name === 'movie_id')).toBe(true);
    expect(db.prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'oauth_identities'").get()).toBeDefined();
  });

  it('updates and returns the signed-in user profile', async () => {
    const session = await registerUser();

    const response = await api()
      .patch('/api/auth/me')
      .set(...auth(session.token))
      .send({ name: 'Updated Name', phone: '+1 (415) 555-0123' })
      .expect(200);

    expect(response.body.user).toMatchObject({
      id: session.user.id,
      name: 'Updated Name',
      phone: '+1 (415) 555-0123',
      email: session.user.email,
    });

    const current = await api().get('/api/auth/me').set(...auth(session.token)).expect(200);
    expect(current.body.user.name).toBe('Updated Name');
  });

  it('rejects invalid profile data without changing the saved profile', async () => {
    const session = await registerUser();

    await api()
      .patch('/api/auth/me')
      .set(...auth(session.token))
      .send({ name: '', phone: 'not a number' })
      .expect(400);

    const current = await api().get('/api/auth/me').set(...auth(session.token)).expect(200);
    expect(current.body.user.name).toBe(session.user.name);
  });
});
