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
export function applyMigrations(): void {
  const files = fs
    .readdirSync(migrationsDir)
    .filter((file) => file.endsWith('.sql'))
    .sort();

  for (const file of files) {
    db.exec(fs.readFileSync(path.join(migrationsDir, file), 'utf8'));
  }
}

/** Drop everything and rebuild the schema. Tests use this between cases. */
export function resetDatabase(): void {
  db.exec('PRAGMA foreign_keys = OFF');
  db.exec('DROP TABLE IF EXISTS bookings');
  db.exec('DROP TABLE IF EXISTS removed_events');
  db.exec('DROP TABLE IF EXISTS events');
  db.exec('DROP TABLE IF EXISTS users');
  db.exec('PRAGMA foreign_keys = ON');
  applyMigrations();
}

export default db;
