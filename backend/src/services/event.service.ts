import db from '../db';
import { badRequest, conflict, notFound } from '../errors';
import type { EventRecord } from '../types';

interface EventRow {
  id: number;
  event_code: string;
  name: string;
  venue: string;
  category: string;
  starts_at: string;
  price: number;
  seats_available: number;
  created_at: string;
  source: string;
  image_url: string | null;
  external_url: string | null;
  description: string;
  movie_id: number | null;
}

export interface EventInput {
  eventCode?: unknown;
  name?: unknown;
  venue?: unknown;
  category?: unknown;
  startsAt?: unknown;
  price?: unknown;
  seatsAvailable?: unknown;
  movieId?: unknown;
}

export interface EventFilters {
  name?: string;
  venue?: string;
  category?: string;
  from?: string;
  to?: string;
  minPrice?: string;
  maxPrice?: string;
}

const CATEGORY_FALLBACK = 'other';

export function toEvent(row: EventRow): EventRecord {
  return {
    id: row.id,
    eventCode: row.event_code,
    name: row.name,
    venue: row.venue,
    category: row.category,
    startsAt: row.starts_at,
    price: row.price,
    seatsAvailable: row.seats_available,
    createdAt: row.created_at,
    source: row.source,
    imageUrl: row.image_url,
    externalUrl: row.external_url,
    description: row.description,
    movieId: row.movie_id,
  };
}

function roundMoney(value: number): number {
  return Math.round(value * 100) / 100;
}

function requireText(value: unknown, field: string): string {
  if (typeof value !== 'string' || !value.trim()) {
    throw badRequest(`${field} is required`);
  }
  return value.trim();
}

function parseDate(value: unknown, field: string): string {
  if (typeof value !== 'string' || !value.trim()) {
    throw badRequest(`${field} is required`);
  }

  const parsed = new Date(value);

  if (Number.isNaN(parsed.getTime())) {
    throw badRequest(`${field} must be a valid date and time`);
  }

  return parsed.toISOString();
}

function parseMoney(value: unknown, field: string): number {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) {
    throw badRequest(`${field} must be a number of 0 or more`);
  }
  return roundMoney(value);
}

function parseSeats(value: unknown, field: string): number {
  if (typeof value !== 'number' || !Number.isInteger(value) || value < 0) {
    throw badRequest(`${field} must be a whole number of 0 or more`);
  }
  return value;
}

function codeExists(eventCode: string, exceptId?: number): boolean {
  const row = exceptId
    ? db.prepare('SELECT id FROM events WHERE event_code = ? AND id <> ?').get(eventCode, exceptId)
    : db.prepare('SELECT id FROM events WHERE event_code = ?').get(eventCode);
  return Boolean(row);
}

function parseMovieId(value: unknown): number {
  const parsed = typeof value === 'number' ? value : Number(value);
  if (!Number.isInteger(parsed) || parsed < 1) {
    throw badRequest('TMDb movie ID must be a positive whole number');
  }
  return parsed;
}

const visibleEvent = 'NOT EXISTS (SELECT 1 FROM removed_events WHERE event_id = events.id)';

export function findEventRow(id: number, includeRemoved = false): EventRow | undefined {
  const condition = includeRemoved ? '' : ` AND ${visibleEvent}`;
  return db.prepare(`SELECT * FROM events WHERE id = ?${condition}`).get(id) as EventRow | undefined;
}

export function getEvent(id: number): EventRecord {
  const row = findEventRow(id);

  if (!row) {
    throw notFound('Event not found');
  }

  return toEvent(row);
}

export function createEvent(input: EventInput): EventRecord {
  const eventCode = requireText(input.eventCode, 'Event code');
  const name = requireText(input.name, 'Name');
  const venue = requireText(input.venue, 'Venue');
  const category = typeof input.category === 'string' && input.category.trim()
    ? input.category.trim().toLowerCase()
    : CATEGORY_FALLBACK;
  const startsAt = parseDate(input.startsAt, 'Start date and time');
  if (new Date(startsAt).getTime() <= Date.now()) {
    throw badRequest('Start date and time must be in the future');
  }
  const price = parseMoney(input.price, 'Price');
  const seatsAvailable = parseSeats(input.seatsAvailable, 'Seats available');
  const movieId = input.movieId === undefined || input.movieId === null || input.movieId === ''
    ? null
    : parseMovieId(input.movieId);

  if (codeExists(eventCode)) {
    throw conflict(`An event with the code ${eventCode} already exists`);
  }

  const result = db
    .prepare(
      `INSERT INTO events (event_code, name, venue, category, starts_at, price, seats_available, created_at, movie_id)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    .run(eventCode, name, venue, category, startsAt, price, seatsAvailable, new Date().toISOString(), movieId);

  return getEvent(Number(result.lastInsertRowid));
}

export function updateEvent(id: number, input: EventInput): EventRecord {
  const existing = findEventRow(id);

  if (!existing) {
    throw notFound('Event not found');
  }

  const eventCode = input.eventCode === undefined ? existing.event_code : requireText(input.eventCode, 'Event code');
  const name = input.name === undefined ? existing.name : requireText(input.name, 'Name');
  const venue = input.venue === undefined ? existing.venue : requireText(input.venue, 'Venue');
  const category = input.category === undefined
    ? existing.category
    : requireText(input.category, 'Category').toLowerCase();
  const startsAt = input.startsAt === undefined ? existing.starts_at : parseDate(input.startsAt, 'Start date and time');
  const price = input.price === undefined ? existing.price : parseMoney(input.price, 'Price');
  const seatsAvailable = input.seatsAvailable === undefined
    ? existing.seats_available
    : parseSeats(input.seatsAvailable, 'Seats available');
  const movieId = input.movieId === undefined
    ? existing.movie_id
    : input.movieId === null || input.movieId === ''
      ? null
      : parseMovieId(input.movieId);

  if (codeExists(eventCode, id)) {
    throw conflict(`An event with the code ${eventCode} already exists`);
  }

  db.prepare(
    `UPDATE events
        SET event_code = ?, name = ?, venue = ?, category = ?, starts_at = ?, price = ?, seats_available = ?, movie_id = ?
      WHERE id = ?`,
  ).run(eventCode, name, venue, category, startsAt, price, seatsAvailable, movieId, id);

  return getEvent(id);
}

export function deleteEvent(id: number): void {
  const result = db.prepare('INSERT OR IGNORE INTO removed_events (event_id) SELECT id FROM events WHERE id = ?').run(id);

  if (result.changes === 0) {
    throw notFound('Event not found');
  }
}

function selectUpcoming(nowIso: string): EventRow[] {
  return db
    .prepare(`SELECT * FROM events WHERE starts_at > ? AND ${visibleEvent} ORDER BY starts_at ASC`)
    .all(nowIso) as EventRow[];
}

export function listUpcomingEvents(): EventRecord[] {
  return selectUpcoming(new Date().toISOString()).map(toEvent);
}

function dateBound(value: string, edge: 'start' | 'end'): string {
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    const midnight = new Date(`${value}T00:00:00.000Z`);
    if (!Number.isFinite(midnight.getTime()) || midnight.toISOString().slice(0, 10) !== value) {
      throw badRequest('Date filters must be valid dates');
    }
    return edge === 'start' ? `${value}T00:00:00.000Z` : `${value}T23:59:59.999Z`;
  }

  const parsed = new Date(value);

  if (Number.isNaN(parsed.getTime())) {
    throw badRequest('Date filters must be valid dates');
  }

  return parsed.toISOString();
}

function numberBound(value: string, field: string): number {
  const parsed = Number(value);

  if (!Number.isFinite(parsed) || parsed < 0) {
    throw badRequest(`${field} must be a number of 0 or more`);
  }

  return parsed;
}

export function searchEvents(filters: EventFilters): EventRecord[] {
  const clauses: string[] = ['starts_at > ?', visibleEvent];
  const params: unknown[] = [new Date().toISOString()];

  if (filters.name) {
    clauses.push('name LIKE ? COLLATE NOCASE');
    params.push(`%${filters.name.trim()}%`);
  }

  if (filters.venue) {
    clauses.push('venue LIKE ? COLLATE NOCASE');
    params.push(`%${filters.venue.trim()}%`);
  }

  if (filters.category) {
    clauses.push('category = ? COLLATE NOCASE');
    params.push(filters.category.trim());
  }

  if (filters.from) {
    clauses.push('starts_at >= ?');
    params.push(dateBound(filters.from, 'start'));
  }

  if (filters.to) {
    clauses.push('starts_at <= ?');
    params.push(dateBound(filters.to, 'end'));
  }

  const min = filters.minPrice ? numberBound(filters.minPrice, 'Minimum price') : undefined;
  const max = filters.maxPrice ? numberBound(filters.maxPrice, 'Maximum price') : undefined;

  if (min !== undefined && max !== undefined && min > max) {
    throw badRequest('Minimum price cannot exceed maximum price');
  }
  if (min !== undefined) {
    clauses.push('price >= ?');
    params.push(min);
  }
  if (max !== undefined) {
    clauses.push('price <= ?');
    params.push(max);
  }

  const rows = db
    .prepare(`SELECT * FROM events WHERE ${clauses.join(' AND ')} ORDER BY starts_at ASC`)
    .all(...params) as EventRow[];

  return rows.map(toEvent);
}

export function addSeats(id: number, seats: unknown): EventRecord {
  if (typeof seats !== 'number' || !Number.isInteger(seats) || seats < 1) {
    throw badRequest('Seats to add must be a whole number of at least 1');
  }

  const existing = findEventRow(id);

  if (!existing) {
    throw notFound('Event not found');
  }

  db.prepare('UPDATE events SET seats_available = seats_available + ? WHERE id = ?').run(seats, id);

  return getEvent(id);
}
