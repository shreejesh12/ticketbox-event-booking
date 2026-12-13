import { api, registerUser, resetDb } from './helpers';

beforeEach(() => resetDb());

describe('POST /api/auth/login', () => {
  it('returns a token for the right credentials', async () => {
    const session = await registerUser({ email: 'login@example.com', password: 'password123' });

    const response = await api()
      .post('/api/auth/login')
      .send({ email: 'login@example.com', password: 'password123' })
      .expect(200);

    expect(response.body.token).toEqual(expect.any(String));
    expect(response.body.user).toMatchObject({ id: session.user.id, email: 'login@example.com' });
  });

  it('returns 401 for a wrong password', async () => {
    await registerUser({ email: 'wrongpass@example.com', password: 'password123' });

    const response = await api()
      .post('/api/auth/login')
      .send({ email: 'wrongpass@example.com', password: 'password124' })
      .expect(401);

    expect(response.body.error).toMatch(/invalid email or password/i);
  });

  it('returns the same 401 message for an unknown email', async () => {
    const response = await api()
      .post('/api/auth/login')
      .send({ email: 'nobody@example.com', password: 'password123' })
      .expect(401);

    expect(response.body.error).toMatch(/invalid email or password/i);
  });
});
