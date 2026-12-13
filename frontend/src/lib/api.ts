const baseUrl = (import.meta.env.VITE_API_URL as string | undefined) ?? '/api';

export class ApiError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

export type Role = 'user' | 'admin';
export type BookingStatus = 'confirmed' | 'cancelled';

export interface User {
  id: number;
  name: string;
  email: string;
  role: Role;
}

export interface Event {
  id: number;
  eventCode: string;
  name: string;
  venue: string;
  category: string;
  startsAt: string;
  price: number;
  seatsAvailable: number;
  createdAt: string;
}

export interface Booking {
  id: number;
  userId: number;
  eventId: number;
  tickets: number;
  totalPrice: number;
  bookedAt: string;
  status: BookingStatus;
  event: {
    id: number;
    eventCode: string;
    name: string;
    venue: string;
    category: string;
    startsAt: string;
    price: number;
  };
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface EventInput {
  eventCode: string;
  name: string;
  venue: string;
  category: string;
  startsAt: string;
  price: number;
  seatsAvailable: number;
}

export interface EventFilters {
  name?: string;
  venue?: string;
  category?: string;
  from?: string;
  to?: string;
  minPrice?: string;
  maxPrice?: string;
}

const TOKEN_KEY = 'ticketbox.token';

export function getToken(): string | null {
  return window.localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string | null): void {
  if (token) {
    window.localStorage.setItem(TOKEN_KEY, token);
  } else {
    window.localStorage.removeItem(TOKEN_KEY);
  }
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = getToken();
  const response = await fetch(`${baseUrl}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(init.headers ?? {}),
    },
  });

  if (response.status === 204) {
    return undefined as T;
  }

  const text = await response.text();
  const body = text ? JSON.parse(text) : null;

  if (!response.ok) {
    const message = body && typeof body.error === 'string' ? body.error : response.statusText;
    throw new ApiError(response.status, message || 'Something went wrong');
  }

  return body as T;
}

function queryString(filters: EventFilters): string {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== null && `${value}`.trim() !== '') {
      params.set(key, `${value}`);
    }
  });
  const query = params.toString();
  return query ? `?${query}` : '';
}

export const api = {
  register: (input: { name: string; email: string; password: string }) =>
    request<AuthResponse>('/auth/register', { method: 'POST', body: JSON.stringify(input) }),

  login: (input: { email: string; password: string }) =>
    request<AuthResponse>('/auth/login', { method: 'POST', body: JSON.stringify(input) }),

  me: () => request<{ user: User }>('/auth/me'),

  listEvents: (signal?: AbortSignal) => request<{ events: Event[] }>('/events', { signal }),

  searchEvents: (filters: EventFilters, signal?: AbortSignal) =>
    request<{ events: Event[] }>(`/events/search${queryString(filters)}`, { signal }),

  getEvent: (id: number, signal?: AbortSignal) => request<{ event: Event }>(`/events/${id}`, { signal }),

  createEvent: (input: EventInput) =>
    request<{ event: Event }>('/events', { method: 'POST', body: JSON.stringify(input) }),

  updateEvent: (id: number, input: Partial<EventInput>) =>
    request<{ event: Event }>(`/events/${id}`, { method: 'PUT', body: JSON.stringify(input) }),

  deleteEvent: (id: number) => request<void>(`/events/${id}`, { method: 'DELETE' }),

  addSeats: (id: number, seats: number) =>
    request<{ event: Event }>(`/events/${id}/add-seats`, { method: 'POST', body: JSON.stringify({ seats }) }),

  book: (eventId: number, tickets: number) =>
    request<{ booking: Booking }>(`/events/${eventId}/book`, {
      method: 'POST',
      body: JSON.stringify({ tickets }),
    }),

  myBookings: () => request<{ bookings: Booking[] }>('/bookings/me'),

  cancelBooking: (id: number) =>
    request<{ booking: Booking }>(`/bookings/${id}/cancel`, { method: 'POST' }),
};
