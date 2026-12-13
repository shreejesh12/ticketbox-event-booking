import { useEffect, useState } from 'react';
import Dialog from './Dialog';
import Field from './Field';
import { api, type Event, type EventInput } from '../lib/api';
import { CATEGORY_OPTIONS } from '../lib/categories';
import { toDateTimeInput } from '../lib/format';

interface EventFormDialogProps {
  open: boolean;
  event: Event | null;
  onClose: () => void;
  onSaved: (message: string) => void;
}

interface FormState {
  eventCode: string;
  name: string;
  venue: string;
  category: string;
  startsAt: string;
  price: string;
  seatsAvailable: string;
  movieId: string;
}

function emptyState(): FormState {
  const inAWeek = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
  inAWeek.setHours(19, 0, 0, 0);

  return {
    eventCode: '',
    name: '',
    venue: '',
    category: 'concert',
    startsAt: toDateTimeInput(inAWeek.toISOString()),
    price: '500',
    seatsAvailable: '100',
    movieId: '',
  };
}

function fromEvent(event: Event): FormState {
  return {
    eventCode: event.eventCode,
    name: event.name,
    venue: event.venue,
    category: event.category,
    startsAt: toDateTimeInput(event.startsAt),
    price: String(event.price),
    seatsAvailable: String(event.seatsAvailable),
    movieId: event.movieId ? String(event.movieId) : '',
  };
}

export default function EventFormDialog({ open, event, onClose, onSaved }: EventFormDialogProps) {
  const [form, setForm] = useState<FormState>(emptyState);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return;
    setForm(event ? fromEvent(event) : emptyState());
    setError(null);
  }, [open, event]);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function save() {
    const start = new Date(form.startsAt);
    if (Number.isNaN(start.getTime())) {
      setError('Enter a valid start date and time');
      return;
    }
    if (!event && start.getTime() <= Date.now()) {
      setError('Start date and time must be in the future');
      return;
    }
    setSaving(true);
    setError(null);

    const payload: EventInput = {
      eventCode: form.eventCode.trim(),
      name: form.name.trim(),
      venue: form.venue.trim(),
      category: form.category,
      startsAt: start.toISOString(),
      price: Number(form.price),
      seatsAvailable: Number(form.seatsAvailable),
      movieId: form.category === 'movie' && form.movieId ? Number(form.movieId) : null,
    };

    try {
      if (event) {
        await api.updateEvent(event.id, payload);
        onSaved(`${payload.name} updated`);
      } else {
        await api.createEvent(payload);
        onSaved(`${payload.name} created`);
      }
      onClose();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not save the event');
    } finally {
      setSaving(false);
    }
  }

  return (
    <Dialog
      open={open}
      title={event ? 'Edit event' : 'New event'}
      description={event ? event.eventCode : 'Add an event to the catalogue'}
      onClose={onClose}
      footer={
        <>
          <button type="button" className="btn-ghost" onClick={onClose} disabled={saving}>
            Cancel
          </button>
          <button type="button" className="btn-primary" onClick={save} disabled={saving}>
            {saving ? 'Saving…' : event ? 'Save changes' : 'Create event'}
          </button>
        </>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Event code">
          <input className="input" value={form.eventCode} onChange={(e) => update('eventCode', e.target.value)} />
        </Field>
        <Field label="Category">
          <select className="input" value={form.category} onChange={(e) => update('category', e.target.value)}>
            {CATEGORY_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option.charAt(0).toUpperCase() + option.slice(1)}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Name">
        <input className="input" value={form.name} onChange={(e) => update('name', e.target.value)} />
      </Field>

      <Field label="Venue">
        <input className="input" value={form.venue} onChange={(e) => update('venue', e.target.value)} />
      </Field>

      {form.category === 'movie' ? (
        <Field label="TMDb movie ID" hint="Use the ID from the real TMDb movie page. Only screening details entered by an organiser are bookable.">
          <input
            type="number"
            min={1}
            className="input"
            value={form.movieId}
            onChange={(e) => update('movieId', e.target.value)}
          />
        </Field>
      ) : null}

      <Field label="Starts at">
        <input
          type="datetime-local"
          className="input"
          value={form.startsAt}
          onChange={(e) => update('startsAt', e.target.value)}
        />
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Price (₹)">
          <input
            type="number"
            min={0}
            className="input"
            value={form.price}
            onChange={(e) => update('price', e.target.value)}
          />
        </Field>
        <Field label="Seats available">
          <input
            type="number"
            min={0}
            className="input"
            value={form.seatsAvailable}
            onChange={(e) => update('seatsAvailable', e.target.value)}
          />
        </Field>
      </div>

      {error ? (
        <p className="rounded-xl bg-danger-500/10 px-4 py-3 text-sm font-medium text-danger-500">{error}</p>
      ) : null}
    </Dialog>
  );
}
