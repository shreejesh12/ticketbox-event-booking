import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import type { Event } from './api';

export function authReturnTo(state: unknown): string {
  const from = (state as { from?: unknown } | null)?.from;
  return typeof from === 'string' && /^\/(?:bookings|admin|events\/\d+(?:\?book=1)?)?$/.test(from)
    ? from
    : '/';
}

export function useBookingGate() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  function requestBooking(event: Event, openBooking: (event: Event) => void) {
    if (loading) return;
    if (user) openBooking(event);
    else navigate('/login', { state: { from: `/events/${event.id}?book=1` } });
  }

  return { user, loading, requestBooking };
}
