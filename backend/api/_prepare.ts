import fs from 'node:fs';
import path from 'node:path';

/**
 * Vercel functions get a read-only filesystem apart from /tmp, and /tmp starts
 * empty on every cold start. The database file seeded during the build is
 * copied into /tmp before the Express app opens it, so the API has its demo
 * accounts and events on the first request of each instance.
 */
const target = process.env.DATABASE_PATH ?? '/tmp/data/app.db';

if (target !== ':memory:' && !fs.existsSync(target)) {
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(path.join(process.cwd(), 'seed-data', 'ticketbox-db'), target);
}
