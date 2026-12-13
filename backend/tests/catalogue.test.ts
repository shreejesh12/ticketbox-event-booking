import db from '../src/db';
import { api, futureIso, resetDb } from './helpers';

const originalEnv = {
  ticketmaster: process.env.TICKETMASTER_API_KEY,
  tmdb: process.env.TMDB_ACCESS_TOKEN,
  google: process.env.GOOGLE_CLIENT_ID,
  microsoft: process.env.MICROSOFT_CLIENT_ID,
  tenant: process.env.MICROSOFT_TENANT_ID,
};

function restoreEnv(name: string, value: string | undefined): void {
  if (value === undefined) delete process.env[name];
  else process.env[name] = value;
}

beforeEach(() => {
  resetDb();
  delete process.env.TICKETMASTER_API_KEY;
  delete process.env.TMDB_ACCESS_TOKEN;
  delete process.env.GOOGLE_CLIENT_ID;
  delete process.env.MICROSOFT_CLIENT_ID;
  delete process.env.MICROSOFT_TENANT_ID;
  jest.restoreAllMocks();
});

afterAll(() => {
  restoreEnv('TICKETMASTER_API_KEY', originalEnv.ticketmaster);
  restoreEnv('TMDB_ACCESS_TOKEN', originalEnv.tmdb);
  restoreEnv('GOOGLE_CLIENT_ID', originalEnv.google);
  restoreEnv('MICROSOFT_CLIENT_ID', originalEnv.microsoft);
  restoreEnv('MICROSOFT_TENANT_ID', originalEnv.tenant);
});

describe('live catalogue providers', () => {
  it('reports provider readiness without exposing credentials', async () => {
    process.env.TMDB_ACCESS_TOKEN = 'tmdb-private-token';

    const response = await api().get('/api/catalogue/status').expect(200);

    expect(response.body.status).toEqual({
      city: 'Mumbai',
      ticketmasterConfigured: false,
      tmdbConfigured: true,
      googleConfigured: false,
      microsoftConfigured: false,
    });
    expect(JSON.stringify(response.body)).not.toContain('tmdb-private-token');
  });

<<<<<<< HEAD
  it('returns the local curated catalogue when TMDb is not configured', async () => {
    const response = await api().get('/api/catalogue/movies').expect(200);
    expect(response.body.movies.length).toBeGreaterThanOrEqual(8);
    expect(response.body.movies[0]).toMatchObject({ title: 'Dune: Part Two', posterUrl: '/movies/dune-part-two.jpg' });
=======
  it('returns a clear configuration error instead of sample movies', async () => {
    const response = await api().get('/api/catalogue/movies').expect(503);
    expect(response.body.error).toMatch(/TMDB_ACCESS_TOKEN/);
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
  });

  it('loads genuine movie records and poster URLs from TMDb', async () => {
    process.env.TMDB_ACCESS_TOKEN = 'test-token';
    const fetchMock = jest.spyOn(global, 'fetch').mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({
        results: [{
          id: 101,
          title: 'Real Movie',
          overview: 'Provider-supplied synopsis.',
          poster_path: '/poster.jpg',
          backdrop_path: '/backdrop.jpg',
          release_date: '2026-01-01',
          original_language: 'hi',
          vote_average: 8.2,
          genre_ids: [18],
        }],
      }),
    } as Response);

    const response = await api().get('/api/catalogue/movies').expect(200);

    expect(response.body.movies[0]).toMatchObject({
      id: 101,
      title: 'Real Movie',
      posterUrl: 'https://image.tmdb.org/t/p/w500/poster.jpg',
      backdropUrl: 'https://image.tmdb.org/t/p/w1280/backdrop.jpg',
    });
    expect(fetchMock).toHaveBeenCalledWith(
      'https://api.themoviedb.org/3/movie/now_playing?region=IN&language=en-IN&page=1',
      expect.objectContaining({ headers: { Authorization: 'Bearer test-token', Accept: 'application/json' } }),
    );
  });

  it('requests Ticketmaster events for Mumbai and stores their provider image and source link', async () => {
    process.env.TICKETMASTER_API_KEY = 'test-ticketmaster-key';
    jest.spyOn(global, 'fetch').mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({
        _embedded: {
          events: [{
            id: 'real-evt-1',
            name: 'Real Mumbai Concert',
            url: 'https://ticketmaster.example/real-evt-1',
            info: 'Provider-supplied event details.',
            images: [{ url: 'https://images.example/concert.jpg', ratio: '16_9', width: 1600 }],
            dates: { start: { dateTime: futureIso(10) } },
            priceRanges: [{ min: 1200, currency: 'INR' }],
            classifications: [{ segment: { name: 'Music' } }],
            _embedded: { venues: [{ name: 'Mumbai Arena', city: { name: 'Mumbai' } }] },
          }],
        },
      }),
    } as Response);

    const response = await api().get('/api/events').expect(200);
    const event = response.body.events[0];
    const requestUrl = new URL(String(jest.mocked(global.fetch).mock.calls[0][0]));

    expect(requestUrl.searchParams.get('city')).toBe('Mumbai');
    expect(requestUrl.searchParams.get('countryCode')).toBe('IN');
    expect(requestUrl.searchParams.get('apikey')).toBe('test-ticketmaster-key');
    expect(event).toMatchObject({
      name: 'Real Mumbai Concert',
      category: 'concert',
      source: 'ticketmaster',
      imageUrl: 'https://images.example/concert.jpg',
      externalUrl: 'https://ticketmaster.example/real-evt-1',
    });
  });

  it('hides previously synchronized provider listings when no key is configured', async () => {
    db.prepare(
      `INSERT INTO events
       (event_code, name, venue, category, starts_at, price, seats_available, created_at, source, external_id)
       VALUES ('TM-old', 'Old provider event', 'Mumbai', 'concert', ?, 100, 10, ?, 'ticketmaster', 'old')`,
    ).run(futureIso(), new Date().toISOString());

    const response = await api().get('/api/events').expect(200);
    const hidden = db.prepare('SELECT COUNT(*) AS count FROM removed_events').get() as { count: number };

    expect(response.body.events).toHaveLength(0);
    expect(hidden.count).toBe(1);
  });

  it('keeps Google OAuth unavailable until the server client ID is configured', async () => {
    const response = await api().post('/api/auth/oauth/google').send({ credential: 'not-a-token' }).expect(503);
    expect(response.body.error).toMatch(/Google sign-in is not configured/);
  });
});
