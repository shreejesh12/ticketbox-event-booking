import fs from 'node:fs';
import path from 'node:path';
import db from '../src/db';

type SeedEvent = {
  id: string; title: string; category: string; startsAt: string; price: number;
  venue: string; city: string; seatsAvailable: number; source: string; page: string;
  imageTitle: string; imageUrl: string; imageSourceUrl: string;
};

const cataloguePath = path.join(__dirname, '..', 'data', 'catalogue.json');
const listings = JSON.parse(fs.readFileSync(cataloguePath, 'utf8')) as SeedEvent[];
const insert = db.prepare(`
  INSERT INTO events
    (event_code, name, venue, category, starts_at, price, seats_available, created_at,
     source, external_id, image_url, external_url, description)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  ON CONFLICT(event_code) DO UPDATE SET
    name=excluded.name, venue=excluded.venue, category=excluded.category,
    starts_at=excluded.starts_at, price=excluded.price, seats_available=excluded.seats_available,
    source=excluded.source, external_id=excluded.external_id, image_url=excluded.image_url,
    external_url=excluded.external_url, description=excluded.description
`);
const seedCatalogue = db.transaction((events: SeedEvent[]) => {
  for (const event of events) {
    insert.run(
      event.id.toUpperCase(), event.title, `${event.venue}, ${event.city}`, event.category,
      event.startsAt, event.price, event.seatsAvailable, new Date().toISOString(),
      'curated', event.id, event.imageUrl, event.page,
      `Listing details and poster sourced from ${event.source === 'district' ? 'District' : 'BookMyShow'}. City: ${event.city}. Displayed ticket price is the published starting price. Demo inventory is illustrative.`,
    );
  }
});
seedCatalogue(listings);
console.log(`Seeded ${listings.length} catalogue listings.`);
db.close();
