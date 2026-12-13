import { applyMigrations } from '../src/db';

const files = applyMigrations();
if (files.length === 0) {
  console.log('No migration files found.');
  process.exit(0);
}

files.forEach((file) => console.log(`Applied ${file}`));

console.log('Migrations complete.');
