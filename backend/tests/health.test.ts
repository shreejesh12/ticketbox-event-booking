import request from 'supertest';
import app from '../src/app';

describe('GET /api/health', () => {
  it('responds with ok', async () => {
    const response = await request(app).get('/api/health').expect(200);

    expect(response.body).toEqual({ status: 'ok' });
  });
});
