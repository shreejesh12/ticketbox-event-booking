import request from 'supertest';
import app from '../src/app';
import db, { resetDatabase } from '../src/db';

export const api = () => request(app);

export function resetDb(): void {
  resetDatabase();
}

export function futureIso(daysAhead = 7, hour = 18): string {
  const date = new Date();
  date.setUTCDate(date.getUTCDate() + daysAhead);
  date.setUTCHours(hour, 0, 0, 0);
  return date.toISOString();
}

export function pastIso(daysAgo = 2): string {
  return new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000).toISOString();
}

let emailCounter = 0;

export function uniqueEmail(prefix = 'user'): string {
  emailCounter += 1;
  return `${prefix}${emailCounter}.${Math.random().toString(36).slice(2, 7)}@example.com`;
}

let codeCounter = 0;

export function uniqueCode(prefix = 'EVT'): string {
  codeCounter += 1;
  return `${prefix}-${codeCounter}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
}

export interface Session {
  token: string;
  user: { id: number; name: string; email: string; role: string };
}

export async function registerUser(
  overrides: Partial<{ name: string; email: string; password: string }> = {},
): Promise<Session> {
  const response = await api()
    .post('/api/auth/register')
    .send({
      name: overrides.name ?? 'Test User',
      email: overrides.email ?? uniqueEmail(),
      password: overrides.password ?? 'password123',
    })
    .expect(201);

  return { token: response.body.token, user: response.body.user };
}

export function promoteToAdmin(userId: number): void {
  db.prepare("UPDATE users SET role = 'admin' WHERE id = ?").run(userId);
}

export async function registerAdmin(): Promise<Session> {
  const session = await registerUser();
  promoteToAdmin(session.user.id);
  return session;
}

export function auth(token: string): [string, string] {
  return ['Authorization', `Bearer ${token}`];
}

export interface EventOverrides {
  eventCode?: string;
  name?: string;
  venue?: string;
  category?: string;
  startsAt?: string;
  price?: number;
  seatsAvailable?: number;
}

export function eventPayload(overrides: EventOverrides = {}): Record<string, unknown> {
  return {
    eventCode: overrides.eventCode ?? uniqueCode(),
    name: overrides.name ?? 'Rock Night',
    venue: overrides.venue ?? 'Mumbai Arena',
    category: overrides.category ?? 'concert',
    startsAt: overrides.startsAt ?? futureIso(10),
    price: overrides.price ?? 500,
    seatsAvailable: overrides.seatsAvailable ?? 100,
  };
}

export async function createEvent(adminToken: string, overrides: EventOverrides = {}) {
  return api().post('/api/events').set(...auth(adminToken)).send(eventPayload(overrides));
}

export async function createEventOrFail(adminToken: string, overrides: EventOverrides = {}) {
  const response = await createEvent(adminToken, overrides);
  if (response.status !== 201) {
    throw new Error(`Could not create the fixture event: ${response.status} ${JSON.stringify(response.body)}`);
  }
  return response.body.event;
}
