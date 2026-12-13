import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import type { Event } from './api';
import { usesSeatSelection } from './bookingModes';

export function authReturnTo(state: unknown): string {
  const from = (state as { from?: unknown } | null)?.from;
  return typeof from === 'string' && /^\/(?:bookings(?:\/\d+)?|admin|profile|events\/\d+(?:\?book=1)?|book\/\d+\/(?:seats|tickets|checkout))$/.test(from)
    ? from
    : '/';
}

export function useBookingGate() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  function requestBooking(event: Event) {
    if (loading) return;
    const path = `/book/${event.id}/${usesSeatSelection(event.category) ? 'seats' : 'tickets'}`;
    if (user) navigate(path);
    else navigate('/login', { state: { from: path } });
  }

  return { user, loading, requestBooking };
}
