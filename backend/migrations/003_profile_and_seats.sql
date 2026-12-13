ALTER TABLE users ADD COLUMN phone TEXT NOT NULL DEFAULT '';

CREATE TABLE IF NOT EXISTS booking_seats (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  booking_id  INTEGER NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
  event_id    INTEGER NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  seat_number TEXT    NOT NULL,
  active      INTEGER NOT NULL DEFAULT 1 CHECK (active IN (0, 1)),
  UNIQUE (booking_id, seat_number)
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_booking_seats_active
  ON booking_seats(event_id, seat_number)
  WHERE active = 1;
