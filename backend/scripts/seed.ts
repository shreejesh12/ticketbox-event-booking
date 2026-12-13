import bcrypt from 'bcryptjs';
import db, { applyMigrations } from '../src/db';

/** Idempotently seeds curated, local catalogue fixtures and demo accounts. */
const ADMIN_EMAIL = 'admin@ticketbox.dev';
const ADMIN_PASSWORD = 'Admin@12345';
const USER_EMAIL = 'user@ticketbox.dev';
const USER_PASSWORD = 'User@12345';

type SeedEvent = {
  id: string; title: string; category: string; startsAt: string; price: number;
  venue: string; city: string; seatsAvailable: number; source: string; page: string;
  imageTitle: string; imageUrl: string; imageSourceUrl: string;
};

function upsertUser(name: string, email: string, password: string, role: 'user' | 'admin'): void {
  const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email) as { id: number } | undefined;
  if (existing) {
    db.prepare('UPDATE users SET name = ?, password_hash = ?, role = ? WHERE id = ?').run(
      name, bcrypt.hashSync(password, 10), role, existing.id,
    );
    console.log(`Updated ${role}: ${email}`);
    return;
  }
  db.prepare('INSERT INTO users (name, email, password_hash, role, created_at) VALUES (?, ?, ?, ?, ?)').run(
    name, email, bcrypt.hashSync(password, 10), role, new Date().toISOString(),
  );
  console.log(`Created ${role}: ${email}`);
}

applyMigrations();
upsertUser('Incubyte Admin', ADMIN_EMAIL, ADMIN_PASSWORD, 'admin');
upsertUser('Shrijesh Yadav', USER_EMAIL, USER_PASSWORD, 'user');

console.log('Demo accounts');
console.log(`  admin: ${ADMIN_EMAIL} / ${ADMIN_PASSWORD}`);
console.log(`  user:  ${USER_EMAIL} / ${USER_PASSWORD}`);
db.close();
