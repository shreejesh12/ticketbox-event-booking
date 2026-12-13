import fs from 'node:fs';
import path from 'node:path';
import db from '../src/db';

const migrationsDir = path.join(process.cwd(), 'migrations');

const files = fs
  .readdirSync(migrationsDir)
  .filter((file) => file.endsWith('.sql'))
  .sort();

if (files.length === 0) {
  console.log('No migration files found.');
  process.exit(0);
}

for (const file of files) {
  const sql = fs.readFileSync(path.join(migrationsDir, file), 'utf8');
  db.exec(sql);
  console.log(`Applied ${file}`);
}

console.log('Migrations complete.');
