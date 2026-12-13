import bcrypt from 'bcryptjs';
import db, { applyMigrations } from '../src/db';

/**
 * Fills the database with a demo admin, a demo user and a set of upcoming events,
 * so the app opens with something worth looking at. Safe to run more than once.
 */

interface SeedEvent {
  code: string;
  name: string;
  venue: string;
  category: string;
  daysAhead: number;
  hour: number;
  price: number;
  seats: number;
}

const ADMIN_EMAIL = 'admin@ticketbox.dev';
const ADMIN_PASSWORD = 'Admin@12345';
const USER_EMAIL = 'user@ticketbox.dev';
const USER_PASSWORD = 'User@12345';

function isoInDays(daysAhead: number, hour: number): string {
  const date = new Date();
  date.setDate(date.getDate() + daysAhead);
  date.setHours(hour, 0, 0, 0);
  return date.toISOString();
}

const EVENTS: SeedEvent[] = [
  { code: 'CONC-001', name: 'Midnight Sun Live', venue: 'Jio World Garden, Mumbai', category: 'concert', daysAhead: 6, hour: 19, price: 1499, seats: 240 },
  { code: 'CONF-002', name: 'Product Craft Summit', venue: 'Bengaluru International Centre', category: 'conference', daysAhead: 11, hour: 10, price: 2999, seats: 120 },
  { code: 'SPRT-003', name: 'City Half Marathon', venue: 'Marine Drive, Mumbai', category: 'sports', daysAhead: 18, hour: 6, price: 899, seats: 500 },
  { code: 'THTR-004', name: 'The Last Monsoon', venue: 'Prithvi Theatre, Mumbai', category: 'theatre', daysAhead: 9, hour: 20, price: 650, seats: 80 },
  { code: 'CONC-005', name: 'Acoustic Rooftop Sessions', venue: 'The Terrace, Pune', category: 'concert', daysAhead: 4, hour: 20, price: 499, seats: 60 },
  { code: 'CONF-006', name: 'AI Engineering Meetup', venue: 'WeWork Galaxy, Bengaluru', category: 'conference', daysAhead: 14, hour: 18, price: 0, seats: 150 },
  { code: 'SPRT-007', name: 'Night Basketball Finals', venue: 'NES Complex, Mumbai', category: 'sports', daysAhead: 22, hour: 19, price: 350, seats: 300 },
  { code: 'THTR-008', name: 'Shakespeare in the Park', venue: 'Kamala Nehru Park, Mumbai', category: 'theatre', daysAhead: 27, hour: 18, price: 400, seats: 200 },
  { code: 'CONC-009', name: 'Sold Out: Indie Night', venue: 'antiSOCIAL, Mumbai', category: 'concert', daysAhead: 3, hour: 21, price: 799, seats: 0 },
];

function upsertUser(name: string, email: string, password: string, role: 'user' | 'admin'): void {
  const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email) as { id: number } | undefined;

  if (existing) {
    db.prepare('UPDATE users SET name = ?, password_hash = ?, role = ? WHERE id = ?').run(
      name,
      bcrypt.hashSync(password, 10),
      role,
      existing.id,
    );
    console.log(`Updated ${role}: ${email}`);
    return;
  }

  db.prepare('INSERT INTO users (name, email, password_hash, role, created_at) VALUES (?, ?, ?, ?, ?)').run(
    name,
    email,
    bcrypt.hashSync(password, 10),
    role,
    new Date().toISOString(),
  );
  console.log(`Created ${role}: ${email}`);
}

applyMigrations();

upsertUser('Incubyte Admin', ADMIN_EMAIL, ADMIN_PASSWORD, 'admin');
upsertUser('Shrijesh Yadav', USER_EMAIL, USER_PASSWORD, 'user');

for (const event of EVENTS) {
  const existing = db.prepare('SELECT id FROM events WHERE event_code = ?').get(event.code) as
    | { id: number }
    | undefined;

  if (existing) {
    db.prepare(
      'UPDATE events SET name = ?, venue = ?, category = ?, starts_at = ?, price = ?, seats_available = ? WHERE id = ?',
    ).run(event.name, event.venue, event.category, isoInDays(event.daysAhead, event.hour), event.price, event.seats, existing.id);
    continue;
  }

  db.prepare(
    `INSERT INTO events (event_code, name, venue, category, starts_at, price, seats_available, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
  ).run(
    event.code,
    event.name,
    event.venue,
    event.category,
    isoInDays(event.daysAhead, event.hour),
    event.price,
    event.seats,
    new Date().toISOString(),
  );
}

console.log(`Seeded ${EVENTS.length} events.`);
console.log('');
console.log('Demo accounts');
console.log(`  admin: ${ADMIN_EMAIL} / ${ADMIN_PASSWORD}`);
console.log(`  user:  ${USER_EMAIL} / ${USER_PASSWORD}`);
console.log('');
db.close();
