import db from '../db';
<<<<<<< HEAD
import fs from 'node:fs';
import path from 'node:path';
=======
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
import { ApiError, notFound } from '../errors';

const ticketmasterEndpoint = 'https://app.ticketmaster.com/discovery/v2/events.json';
const tmdbEndpoint = 'https://api.themoviedb.org/3';
const imageEndpoint = 'https://image.tmdb.org/t/p';
const EVENT_CACHE_MS = 60_000;

interface TicketmasterEvent {
  id?: string;
  name?: string;
  url?: string;
  info?: string;
  images?: Array<{ url?: string; ratio?: string; width?: number; fallback?: boolean }>;
  dates?: { start?: { dateTime?: string; localDate?: string; localTime?: string } };
  priceRanges?: Array<{ min?: number; currency?: string }>;
  classifications?: Array<{ segment?: { name?: string } }>;
  _embedded?: { venues?: Array<{ name?: string; city?: { name?: string }; address?: { line1?: string } }> };
}

interface TicketmasterResponse {
  _embedded?: { events?: TicketmasterEvent[] };
}

interface TmdbMovie {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  original_language: string;
  vote_average: number;
  genre_ids?: number[];
  genres?: Array<{ name: string }>;
  runtime?: number | null;
  credits?: { cast?: Array<{ id: number; name: string; character: string }>; crew?: Array<{ job: string; name: string }> };
  videos?: { results?: Array<{ site: string; type: string; key: string; official?: boolean }> };
}

interface TmdbResponse {
  results?: TmdbMovie[];
}

export interface MovieSummary {
  id: number;
  title: string;
  overview: string;
  posterUrl: string | null;
  backdropUrl: string | null;
  releaseDate: string;
  originalLanguage: string;
  voteAverage: number;
  genreIds: number[];
<<<<<<< HEAD
  genres?: string[];
  runtime?: number | null;
=======
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
}

export interface MovieDetails extends MovieSummary {
  genres: string[];
  runtime: number | null;
  cast: Array<{ id: number; name: string; character: string }>;
  director: string | null;
  trailerUrl: string | null;
}

let eventCache: { expiresAt: number; events: number[] } | null = null;

function providerError(provider: string, message: string): ApiError {
  return new ApiError(502, `${provider}: ${message}`);
}

function tmdbToken(): string {
  const token = process.env.TMDB_ACCESS_TOKEN;
  if (!token) throw new ApiError(503, 'TMDb is not configured. Set TMDB_ACCESS_TOKEN in backend/.env.');
  return token;
}

function mapCategory(segment: string): string {
  const normalized = segment.toLowerCase();
  if (normalized.includes('music')) return 'concert';
  if (normalized.includes('sport')) return 'sports';
  if (normalized.includes('theatre') || normalized.includes('arts')) return 'theatre';
  return 'other';
}

function ticketmasterStart(event: TicketmasterEvent): string | null {
  const value = event.dates?.start?.dateTime
    ?? (event.dates?.start?.localDate
      ? `${event.dates.start.localDate}T${event.dates.start.localTime ?? '19:00:00'}`
      : null);
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

function bestEventImage(event: TicketmasterEvent): string | null {
  const candidates = (event.images ?? []).filter((image) => image.url && image.fallback !== true);
  candidates.sort((left, right) => {
    const leftScore = (left.ratio === '16_9' ? 100_000 : 0) + (left.width ?? 0);
    const rightScore = (right.ratio === '16_9' ? 100_000 : 0) + (right.width ?? 0);
    return rightScore - leftScore;
  });
  return candidates[0]?.url ?? null;
}

function tmdbImage(path: string | null, size: 'w500' | 'w1280'): string | null {
  return path ? `${imageEndpoint}/${size}${path}` : null;
}

function movieSummary(movie: TmdbMovie): MovieSummary {
  return {
    id: movie.id,
    title: movie.title,
    overview: movie.overview,
    posterUrl: tmdbImage(movie.poster_path, 'w500'),
    backdropUrl: tmdbImage(movie.backdrop_path, 'w1280'),
    releaseDate: movie.release_date,
    originalLanguage: movie.original_language,
    voteAverage: movie.vote_average,
    genreIds: movie.genre_ids ?? [],
  };
}

async function fetchTmdb<T>(path: string): Promise<T> {
  const token = tmdbToken();
  let response: Response;
  try {
    response = await fetch(`${tmdbEndpoint}${path}`, {
      headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
    });
  } catch {
    throw providerError('TMDb', 'the movie service could not be reached');
  }
  if (response.status === 401 || response.status === 403) {
    throw new ApiError(503, 'TMDb rejected the configured access token. Check TMDB_ACCESS_TOKEN.');
  }
  if (response.status === 404) throw notFound('Movie not found');
  if (!response.ok) throw providerError('TMDb', `request failed (${response.status})`);
  return await response.json() as T;
}

<<<<<<< HEAD
function listSeededMovies(): MovieSummary[] {
  const file = path.resolve(__dirname, '../../data/movies.json');
  const rows = JSON.parse(fs.readFileSync(file, 'utf8')) as Array<{
    id: number; title: string; overview: string; posterLocal: string; backdropLocal?: string; genres: string[];
    language: string; runtime: number; rating: number; releaseDate: string;
  }>;
  return rows.map((movie) => ({
    id: movie.id,
    title: movie.title,
    overview: `${movie.overview}\n\n${movie.genres.join(', ')} · ${movie.language} · ${movie.runtime} min · ${movie.rating.toFixed(1)}/10`,
    posterUrl: movie.posterLocal,
    backdropUrl: movie.backdropLocal ?? movie.posterLocal,
    releaseDate: movie.releaseDate,
    originalLanguage: movie.language.toLowerCase().slice(0, 2),
    voteAverage: movie.rating,
    genreIds: [],
    genres: movie.genres,
    runtime: movie.runtime,
  }));
}

export async function listNowPlayingMovies(): Promise<MovieSummary[]> {
  if (!process.env.TMDB_ACCESS_TOKEN) return listSeededMovies();
=======
export async function listNowPlayingMovies(): Promise<MovieSummary[]> {
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
  const response = await fetchTmdb<TmdbResponse>('/movie/now_playing?region=IN&language=en-IN&page=1');
  return (response.results ?? []).map(movieSummary);
}

export async function getMovieDetails(id: number): Promise<MovieDetails> {
  if (!Number.isInteger(id) || id < 1) throw notFound('Movie not found');
<<<<<<< HEAD
  if (!process.env.TMDB_ACCESS_TOKEN) {
    const row = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../data/movies.json'), 'utf8')) as Array<{ id: number; title: string; overview: string; posterLocal: string; backdropLocal?: string; genres: string[]; language: string; runtime: number; rating: number; releaseDate: string }>;
    const movie = row.find((item) => item.id === id);
    if (!movie) throw notFound('Movie not found');
    return { id: movie.id, title: movie.title, overview: movie.overview, posterUrl: movie.posterLocal, backdropUrl: movie.backdropLocal ?? movie.posterLocal, releaseDate: movie.releaseDate, originalLanguage: movie.language.toLowerCase().slice(0, 2), voteAverage: movie.rating, genreIds: [], genres: movie.genres, runtime: movie.runtime, cast: [], director: null, trailerUrl: null };
  }
=======
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
  const movie = await fetchTmdb<TmdbMovie>(`/movie/${id}?language=en-IN&append_to_response=credits,videos`);
  const trailer = movie.videos?.results?.find((video) => video.site === 'YouTube' && video.type === 'Trailer' && video.official);
  return {
    ...movieSummary(movie),
    genres: (movie.genres ?? []).map((genre) => genre.name),
    runtime: movie.runtime ?? null,
    cast: (movie.credits?.cast ?? []).slice(0, 8),
    director: movie.credits?.crew?.find((person) => person.job === 'Director')?.name ?? null,
    trailerUrl: trailer ? `https://www.youtube.com/watch?v=${trailer.key}` : null,
  };
}

function upsertTicketmasterEvent(event: TicketmasterEvent): number | null {
  if (!event.id || !event.name || !event.url) return null;
  const startsAt = ticketmasterStart(event);
  const imageUrl = bestEventImage(event);
  const price = event.priceRanges?.find((range) => range.currency === 'INR' && Number.isFinite(range.min))?.min;
  const venue = event._embedded?.venues?.[0];
  if (!startsAt || new Date(startsAt).getTime() <= Date.now() || !imageUrl || price === undefined || !venue) return null;

<<<<<<< HEAD
  const venueName = venue.name?.trim() ?? '';
  const cityName = venue.city?.name ?? 'Mumbai';
  const location = [venueName, ...(venueName.toLowerCase().endsWith(cityName.toLowerCase()) ? [] : [cityName]), venue.address?.line1].filter(Boolean).join(', ');
=======
  const location = [venue.name, venue.city?.name ?? 'Mumbai', venue.address?.line1].filter(Boolean).join(', ');
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
  const category = mapCategory(event.classifications?.[0]?.segment?.name ?? '');
  const existing = db.prepare('SELECT id FROM events WHERE source = ? AND external_id = ?')
    .get('ticketmaster', event.id) as { id: number } | undefined;

  if (existing) {
    db.prepare(
      `UPDATE events
          SET name = ?, venue = ?, category = ?, starts_at = ?, price = ?, image_url = ?, external_url = ?, description = ?
        WHERE id = ?`,
    ).run(event.name, location, category, startsAt, price, imageUrl, event.url, event.info ?? '', existing.id);
    db.prepare('DELETE FROM removed_events WHERE event_id = ?').run(existing.id);
    return existing.id;
  }

  const code = `TM-${event.id}`;
  const result = db.prepare(
    `INSERT INTO events
       (event_code, name, venue, category, starts_at, price, seats_available, created_at, source, external_id, image_url, external_url, description)
     VALUES (?, ?, ?, ?, ?, ?, 100, ?, 'ticketmaster', ?, ?, ?, ?)`,
  ).run(code, event.name, location, category, startsAt, price, new Date().toISOString(), event.id, imageUrl, event.url, event.info ?? '');
  return Number(result.lastInsertRowid);
}

export async function syncTicketmasterEvents(): Promise<void> {
  const apiKey = process.env.TICKETMASTER_API_KEY;
  if (!apiKey) {
    db.prepare(
      `INSERT OR IGNORE INTO removed_events (event_id)
       SELECT id FROM events WHERE source = 'ticketmaster'`,
    ).run();
    eventCache = null;
    return;
  }
  if (eventCache && eventCache.expiresAt > Date.now()) return;

  const url = new URL(ticketmasterEndpoint);
  url.searchParams.set('apikey', apiKey);
  url.searchParams.set('city', 'Mumbai');
  url.searchParams.set('countryCode', 'IN');
  url.searchParams.set('sort', 'date,asc');
  url.searchParams.set('size', '50');
  url.searchParams.set('startDateTime', new Date().toISOString().replace(/\.\d{3}Z$/, 'Z'));

  let response: Response;
  try {
    response = await fetch(url);
  } catch {
    throw providerError('Ticketmaster', 'the event service could not be reached');
  }
  if (response.status === 401 || response.status === 403) {
    throw new ApiError(503, 'Ticketmaster rejected the configured API key. Check TICKETMASTER_API_KEY.');
  }
  if (!response.ok) throw providerError('Ticketmaster', `request failed (${response.status})`);

  const payload = await response.json() as TicketmasterResponse;
  db.prepare(
    `INSERT OR IGNORE INTO removed_events (event_id)
     SELECT id FROM events WHERE source = 'ticketmaster'`,
  ).run();
  const eventIds: number[] = [];
  for (const event of payload._embedded?.events ?? []) {
    const id = upsertTicketmasterEvent(event);
    if (id !== null) eventIds.push(id);
  }
  eventCache = { expiresAt: Date.now() + EVENT_CACHE_MS, events: eventIds };
}

export function catalogueStatus() {
  return {
    city: 'Mumbai',
    ticketmasterConfigured: Boolean(process.env.TICKETMASTER_API_KEY),
    tmdbConfigured: Boolean(process.env.TMDB_ACCESS_TOKEN),
    googleConfigured: Boolean(process.env.GOOGLE_CLIENT_ID),
    microsoftConfigured: Boolean(process.env.MICROSOFT_CLIENT_ID && process.env.MICROSOFT_TENANT_ID),
  };
}
