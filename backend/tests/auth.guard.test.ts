import jwt from 'jsonwebtoken';
import { api, auth, registerUser, resetDb } from './helpers';

beforeEach(() => resetDb());

describe('the auth guard', () => {
  it('rejects a protected route with no token', async () => {
    const response = await api().get('/api/bookings/me').expect(401);
    expect(response.body.error).toEqual(expect.any(String));
  });

  it('rejects a malformed token', async () => {
    await api().get('/api/bookings/me').set('Authorization', 'Bearer not-a-real-token').expect(401);
  });

  it('rejects an expired token', async () => {
    const session = await registerUser();
    const expired = jwt.sign({ sub: String(session.user.id) }, process.env.JWT_SECRET as string, {
      expiresIn: '-1h',
    });

    await api().get('/api/bookings/me').set('Authorization', `Bearer ${expired}`).expect(401);
  });

  it('accepts a valid token', async () => {
    const session = await registerUser();
    await api().get('/api/bookings/me').set(...auth(session.token)).expect(200);
  });
});
