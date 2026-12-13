import fs from 'node:fs';
import path from 'node:path';
import db from '../src/db';

type SeedMovie = {
  id: number;
  title: string;
  overview: string;
  posterLocal: string;
  genres: string[];
  language: string;
  runtime: number;
  rating: number;
  releaseDate: string;
  externalUrl: string;
};

const moviesPath = path.join(__dirname, '..', 'data', 'movies.json');
const movies = JSON.parse(fs.readFileSync(moviesPath, 'utf8')) as SeedMovie[];
const insert = db.prepare(`
  INSERT INTO events
    (event_code, name, venue, category, starts_at, price, seats_available, created_at,
     source, external_id, image_url, external_url, description, movie_id)
  VALUES (?, ?, ?, 'movie', ?, ?, ?, ?, 'curated-movie', ?, ?, ?, ?, ?)
  ON CONFLICT(event_code) DO UPDATE SET
    name=excluded.name, venue=excluded.venue, category='movie', starts_at=excluded.starts_at,
    price=excluded.price, seats_available=excluded.seats_available, source=excluded.source,
    external_id=excluded.external_id, image_url=excluded.image_url, external_url=excluded.external_url,
    description=excluded.description, movie_id=excluded.movie_id
`);
const seed = db.transaction((rows: SeedMovie[]) => {
  for (const movie of rows) {
    insert.run(
      `MOVIE-${movie.id}`, movie.title, 'TicketBox Demo Cinema, Mumbai', '2026-12-31T20:00:00+05:30',
      250, 120, new Date().toISOString(), String(movie.id), movie.posterLocal, movie.externalUrl,
      `${movie.overview}\n\nGenres: ${movie.genres.join(', ')}. Language: ${movie.language}. Runtime: ${movie.runtime} minutes. TMDb rating: ${movie.rating.toFixed(1)}/10.\n\nDemo listing, not a live showtime. Screening schedule and seat counts are illustrative.`,
      movie.id,
    );
  }
});
seed(movies);
console.log(`Seeded ${movies.length} movie catalogue entries.`);
db.close();
