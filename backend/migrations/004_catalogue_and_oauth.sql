ALTER TABLE events ADD COLUMN source TEXT NOT NULL DEFAULT 'manual';
ALTER TABLE events ADD COLUMN external_id TEXT;
ALTER TABLE events ADD COLUMN image_url TEXT;
ALTER TABLE events ADD COLUMN external_url TEXT;
ALTER TABLE events ADD COLUMN description TEXT NOT NULL DEFAULT '';
ALTER TABLE events ADD COLUMN movie_id INTEGER;

CREATE UNIQUE INDEX IF NOT EXISTS idx_events_source_external_id
  ON events(source, external_id)
  WHERE external_id IS NOT NULL;

ALTER TABLE bookings ADD COLUMN payment_method TEXT NOT NULL DEFAULT 'legacy';

CREATE TABLE IF NOT EXISTS oauth_identities (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id     INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  provider    TEXT NOT NULL CHECK (provider IN ('google', 'microsoft')),
  subject     TEXT NOT NULL,
  created_at  TEXT NOT NULL,
  UNIQUE (provider, subject),
  UNIQUE (user_id, provider)
);

INSERT OR IGNORE INTO removed_events (event_id)
SELECT id FROM events
WHERE event_code IN (
  'CONC-001', 'CONF-002', 'SPRT-003', 'THTR-004', 'CONC-005',
  'CONF-006', 'SPRT-007', 'THTR-008', 'CONC-009', 'MOVI-010', 'MOVI-011'
);
