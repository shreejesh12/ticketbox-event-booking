import { useEffect, useState } from 'react';
import Dialog from './Dialog';
import { api, type Event } from '../lib/api';

interface SeatDialogProps {
  event: Event | null;
  onClose: () => void;
  onSaved: (message: string) => void;
}

export default function SeatDialog({ event, onClose, onSaved }: SeatDialogProps) {
  const [seats, setSeats] = useState(25);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setSeats(25);
    setError(null);
  }, [event]);

  if (!event) return null;

  async function save() {
    if (!event) return;
    setSaving(true);
    setError(null);

    try {
      await api.addSeats(event.id, seats);
      onSaved(`Added ${seats} seats to ${event.name}`);
      onClose();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not add seats');
    } finally {
      setSaving(false);
    }
  }

  return (
    <Dialog
      open
      title="Add seats"
      description={`${event.name} · ${event.seatsAvailable} available now`}
      onClose={onClose}
      footer={
        <>
          <button type="button" className="btn-ghost" onClick={onClose} disabled={saving}>
            Cancel
          </button>
          <button type="button" className="btn-primary" onClick={save} disabled={saving}>
            {saving ? 'Adding…' : `Add ${seats} seats`}
          </button>
        </>
      }
    >
      <div className="flex items-center gap-3">
        <input
          type="number"
          min={1}
          className="input w-28"
          value={seats}
          onChange={(e) => setSeats(Math.max(1, Math.trunc(Number(e.target.value) || 1)))}
          aria-label="Seats to add"
        />
        {[10, 25, 50, 100].map((quick) => (
          <button key={quick} type="button" className="btn-ghost text-sm" onClick={() => setSeats(quick)}>
            +{quick}
          </button>
        ))}
      </div>

      {error ? (
        <p className="rounded-xl bg-danger-500/10 px-4 py-3 text-sm font-medium text-danger-500">{error}</p>
      ) : null}
    </Dialog>
  );
}
