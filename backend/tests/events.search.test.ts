import db from '../src/db';
import { api, createEventOrFail, futureIso, pastIso, registerAdmin, resetDb } from './helpers';

let adminToken: string;

beforeEach(async () => {
  resetDb();
  const admin = await registerAdmin();
  adminToken = admin.token;

  await createEventOrFail(adminToken, {
    name: 'Rock Night',
    venue: 'Mumbai Arena',
    category: 'concert',
    price: 500,
    startsAt: futureIso(5),
  });
  await createEventOrFail(adminToken, {
    name: 'Startup Conference',
    venue: 'Bengaluru Convention Centre',
    category: 'conference',
    price: 2500,
    startsAt: futureIso(20),
  });
  await createEventOrFail(adminToken, {
    name: 'City Marathon',
    venue: 'Marine Drive',
    category: 'sports',
    price: 300,
    startsAt: futureIso(40),
  });
  const past = await createEventOrFail(adminToken, {
    name: 'Old Rock Reunion',
    venue: 'Pune Grounds',
    category: 'concert',
    price: 400,
  });
  db.prepare('UPDATE events SET starts_at = ? WHERE id = ?').run(pastIso(10), past.id);
});

const search = (query: string) =>
  api().get(`/api/events/search${query}`);

describe('GET /api/events/search', () => {
  it('matches a partial name case-insensitively', async () => {
    const response = await search('?name=rock').expect(200);
    expect(response.body.events.map((event: { name: string }) => event.name)).toEqual(['Rock Night']);
  });

  it('matches by venue', async () => {
    const response = await search('?venue=marine').expect(200);
    expect(response.body.events.map((event: { name: string }) => event.name)).toEqual(['City Marathon']);
  });

  it('matches by category', async () => {
    const response = await search('?category=conference').expect(200);
    expect(response.body.events).toHaveLength(1);
    expect(response.body.events[0].name).toBe('Startup Conference');
  });

  it('matches a date range', async () => {
    const from = new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
    const to = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);

    const response = await search(`?from=${from}&to=${to}`).expect(200);
    expect(response.body.events.map((event: { name: string }) => event.name)).toEqual(['Startup Conference']);
  });

  it('matches a price range', async () => {
    const response = await search('?minPrice=350&maxPrice=600').expect(200);
    expect(response.body.events.map((event: { name: string }) => event.name)).toEqual(['Rock Night']);
  });

  it('combines two filters with AND', async () => {
    const response = await search('?category=concert&maxPrice=600').expect(200);
    expect(response.body.events.map((event: { name: string }) => event.name)).toEqual(['Rock Night']);
  });

  it('returns an empty array when nothing matches', async () => {
    const response = await search('?name=nothing-matches-this').expect(200);
    expect(response.body.events).toEqual([]);
  });

  it('never returns a past event, even when the name matches', async () => {
    const response = await search('?name=rock').expect(200);
    expect(response.body.events.map((event: { name: string }) => event.name)).not.toContain('Old Rock Reunion');
  });

  it('rejects an invalid price filter', async () => {
    await search('?minPrice=abc').expect(400);
  });

  it('is available without signing in', async () => {
    const response = await api().get('/api/events/search?name=rock').expect(200);
    expect(response.body.events).toHaveLength(1);
  });
  it('rejects an impossible calendar date', async () => {
    await search('?from=2026-02-30').expect(400, { error: 'Date filters must be valid dates' });
  });

  it('rejects reversed price bounds', async () => {
    await search('?minPrice=1000&maxPrice=1').expect(400, { error: 'Minimum price cannot exceed maximum price' });
  });
});
