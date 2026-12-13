import db from '../src/db';
import { api, auth, registerUser, resetDb, uniqueEmail } from './helpers';

beforeEach(() => resetDb());

describe('POST /api/auth/register', () => {
  it('creates a user and returns a token', async () => {
    const email = uniqueEmail('new');
    const response = await api()
      .post('/api/auth/register')
      .send({ name: 'Asha Rao', email, password: 'password123' })
      .expect(201);

    expect(response.body.token).toEqual(expect.any(String));
    expect(response.body.user).toMatchObject({ name: 'Asha Rao', email, role: 'user' });
    expect(response.body.user.id).toEqual(expect.any(Number));
    expect(response.body.user).not.toHaveProperty('password');
    expect(response.body.user).not.toHaveProperty('password_hash');
  });

  it('stores the password hashed and never returns it', async () => {
    const session = await registerUser({ password: 'password123' });
    const row = db.prepare('SELECT password_hash FROM users WHERE id = ?').get(session.user.id) as {
      password_hash: string;
    };

    expect(row.password_hash).not.toBe('password123');
    expect(row.password_hash.length).toBeGreaterThan(20);
    expect(JSON.stringify(session)).not.toContain('password123');
  });

  it('rejects a duplicate email', async () => {
    const email = uniqueEmail('dupe');
    await api().post('/api/auth/register').send({ name: 'First', email, password: 'password123' }).expect(201);

    const response = await api()
      .post('/api/auth/register')
      .send({ name: 'Second', email: email.toUpperCase(), password: 'password123' })
      .expect(409);

    expect(response.body.error).toMatch(/already exists/i);
    expect(db.prepare('SELECT COUNT(*) AS count FROM users').get()).toEqual({ count: 1 });
  });

  it('rejects a missing name', async () => {
    const response = await api()
      .post('/api/auth/register')
      .send({ email: uniqueEmail(), password: 'password123' })
      .expect(400);

    expect(response.body.error).toMatch(/name/i);
  });

  it('rejects a malformed email', async () => {
    const response = await api()
      .post('/api/auth/register')
      .send({ name: 'No Email', email: 'not-an-email', password: 'password123' })
      .expect(400);

    expect(response.body.error).toMatch(/email/i);
  });

  it('rejects a password shorter than 8 characters', async () => {
    const response = await api()
      .post('/api/auth/register')
      .send({ name: 'Short Pass', email: uniqueEmail(), password: 'short' })
      .expect(400);

    expect(response.body.error).toMatch(/password/i);
  });

  it('does not let a caller make themselves an admin', async () => {
    const response = await api()
      .post('/api/auth/register')
      .send({ name: 'Sneaky', email: uniqueEmail(), password: 'password123', role: 'admin' })
      .expect(201);

    expect(response.body.user.role).toBe('user');
  });
});

describe('GET /api/auth/me', () => {
  it('returns the signed-in user', async () => {
    const session = await registerUser({ name: 'Me Myself' });
    const response = await api().get('/api/auth/me').set(...auth(session.token)).expect(200);

    expect(response.body.user).toMatchObject({ id: session.user.id, name: 'Me Myself' });
  });
});
