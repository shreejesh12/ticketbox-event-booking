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
  phone: string;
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
  source?: string;
  imageUrl?: string | null;
  externalUrl?: string | null;
  description?: string;
  movieId?: number | null;
}

export interface Booking {
  id: number;
  userId: number;
  eventId: number;
  tickets: number;
  totalPrice: number;
  bookedAt: string;
  status: BookingStatus;
  seats: string[];
  paymentMethod: string;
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
  movieId?: number | null;
}

export interface Movie {
  id: number;
<<<<<<< HEAD
  genres?: string[];
  runtime?: number | null;
  originalLanguageLabel?: string;
=======
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
  title: string;
  overview: string;
  posterUrl: string | null;
  backdropUrl: string | null;
  releaseDate: string;
  originalLanguage: string;
  voteAverage: number;
  genreIds: number[];
<<<<<<< HEAD
  hypeCount?: number;
  certification?: string;
=======
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
}

export interface MovieDetails extends Movie {
  genres: string[];
  runtime: number | null;
  cast: Array<{ id: number; name: string; character: string }>;
  director: string | null;
  trailerUrl: string | null;
}

export interface CatalogueStatus {
  city: string;
  ticketmasterConfigured: boolean;
  tmdbConfigured: boolean;
  googleConfigured: boolean;
  microsoftConfigured: boolean;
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
  return window.localStorage.getItem(TOKEN_KEY) ?? window.sessionStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string | null, remember = true): void {
  window.localStorage.removeItem(TOKEN_KEY);
  window.sessionStorage.removeItem(TOKEN_KEY);
  if (token) {
    (remember ? window.localStorage : window.sessionStorage).setItem(TOKEN_KEY, token);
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

  googleSignIn: (credential: string) =>
    request<AuthResponse>('/auth/oauth/google', { method: 'POST', body: JSON.stringify({ credential }) }),

  microsoftSignIn: (credential: string) =>
    request<AuthResponse>('/auth/oauth/microsoft', { method: 'POST', body: JSON.stringify({ credential }) }),

  me: () => request<{ user: User }>('/auth/me'),

  updateProfile: (input: { name: string; phone: string }) =>
    request<{ user: User }>('/auth/me', { method: 'PATCH', body: JSON.stringify(input) }),

  listEvents: (signal?: AbortSignal) => request<{ events: Event[] }>('/events', { signal }),

  catalogueStatus: (signal?: AbortSignal) => request<{ status: CatalogueStatus }>('/catalogue/status', { signal }),

  listMovies: (signal?: AbortSignal) => request<{ movies: Movie[] }>('/catalogue/movies', { signal }),

  getMovie: (id: number, signal?: AbortSignal) => request<{ movie: MovieDetails }>(`/catalogue/movies/${id}`, { signal }),

  searchEvents: (filters: EventFilters, signal?: AbortSignal) =>
    request<{ events: Event[] }>(`/events/search${queryString(filters)}`, { signal }),

  getEvent: (id: number, signal?: AbortSignal) => request<{ event: Event }>(`/events/${id}`, { signal }),

  eventSeats: (id: number, signal?: AbortSignal) =>
    request<{ seats: string[] }>(`/events/${id}/seats`, { signal }),

  createEvent: (input: EventInput) =>
    request<{ event: Event }>('/events', { method: 'POST', body: JSON.stringify(input) }),

  updateEvent: (id: number, input: Partial<EventInput>) =>
    request<{ event: Event }>(`/events/${id}`, { method: 'PUT', body: JSON.stringify(input) }),

  deleteEvent: (id: number) => request<void>(`/events/${id}`, { method: 'DELETE' }),

  addSeats: (id: number, seats: number) =>
    request<{ event: Event }>(`/events/${id}/add-seats`, { method: 'POST', body: JSON.stringify({ seats }) }),

  book: (eventId: number, tickets: number, seats?: string[], paymentMethod?: string) =>
    request<{ booking: Booking }>(`/events/${eventId}/book`, {
      method: 'POST',
      body: JSON.stringify({ tickets, ...(seats ? { seats } : {}), ...(paymentMethod ? { paymentMethod } : {}) }),
    }),

  myBookings: () => request<{ bookings: Booking[] }>('/bookings/me'),

  cancelBooking: (id: number) =>
    request<{ booking: Booking }>(`/bookings/${id}/cancel`, { method: 'POST' }),
};
