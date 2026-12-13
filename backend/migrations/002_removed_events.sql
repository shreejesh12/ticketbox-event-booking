-- An admin removal hides the event without deleting its booking history.
CREATE TABLE IF NOT EXISTS removed_events (
  event_id INTEGER PRIMARY KEY REFERENCES events(id) ON DELETE CASCADE
);
