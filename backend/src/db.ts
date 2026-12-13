import Database from 'better-sqlite3';
import fs from 'node:fs';
import path from 'node:path';
import 'dotenv/config';

const databasePath = process.env.DATABASE_PATH ?? path.join(process.cwd(), 'data', 'app.db');

if (databasePath !== ':memory:') {
  fs.mkdirSync(path.dirname(databasePath), { recursive: true });
}

export const db = new Database(databasePath);

db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

const migrationsDir = path.join(__dirname, '..', 'migrations');

/** Apply every .sql file in migrations/, in order. Safe to run more than once. */
export function applyMigrations(): string[] {
  const files = fs
    .readdirSync(migrationsDir)
    .filter((file) => file.endsWith('.sql'))
    .sort();
  const applied: string[] = [];

  for (const file of files) {
    let sql = fs.readFileSync(path.join(migrationsDir, file), 'utf8');

    if (file === '003_profile_and_seats.sql') {
      const columns = db.prepare('PRAGMA table_info(users)').all() as Array<{ name: string }>;
      if (columns.some((column) => column.name === 'phone')) {
        sql = sql.replace("ALTER TABLE users ADD COLUMN phone TEXT NOT NULL DEFAULT '';", '');
      }
    }

    if (file === '004_catalogue_and_oauth.sql') {
      const eventColumns = db.prepare('PRAGMA table_info(events)').all() as Array<{ name: string }>;
      const bookingColumns = db.prepare('PRAGMA table_info(bookings)').all() as Array<{ name: string }>;
      for (const column of ['source', 'external_id', 'image_url', 'external_url', 'description', 'movie_id']) {
        if (eventColumns.some((item) => item.name === column)) {
          sql = sql.replace(new RegExp(`ALTER TABLE events ADD COLUMN ${column}[^;]*;`), '');
        }
      }
      if (bookingColumns.some((column) => column.name === 'payment_method')) {
        sql = sql.replace("ALTER TABLE bookings ADD COLUMN payment_method TEXT NOT NULL DEFAULT 'legacy';", '');
      }
    }

    db.exec(sql);
    applied.push(file);
  }

  return applied;
}

/** Drop everything and rebuild the schema. Tests use this between cases. */
export function resetDatabase(): void {
  db.exec('PRAGMA foreign_keys = OFF');
  db.exec('DROP TABLE IF EXISTS booking_seats');
  db.exec('DROP TABLE IF EXISTS oauth_identities');
  db.exec('DROP TABLE IF EXISTS bookings');
  db.exec('DROP TABLE IF EXISTS removed_events');
  db.exec('DROP TABLE IF EXISTS events');
  db.exec('DROP TABLE IF EXISTS users');
  db.exec('PRAGMA foreign_keys = ON');
  applyMigrations();
}

export default db;
