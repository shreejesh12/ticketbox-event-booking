export type Role = 'user' | 'admin';

export type BookingStatus = 'confirmed' | 'cancelled';

export interface PublicUser {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: Role;
}

export interface UserRow extends PublicUser {
  password_hash: string;
  created_at: string;
}

export interface EventRecord {
  id: number;
  eventCode: string;
  name: string;
  venue: string;
  category: string;
  startsAt: string;
  price: number;
  seatsAvailable: number;
  createdAt: string;
  source: string;
  imageUrl: string | null;
  externalUrl: string | null;
  description: string;
  movieId: number | null;
}

export interface BookingRecord {
  id: number;
  userId: number;
  eventId: number;
  tickets: number;
  totalPrice: number;
  bookedAt: string;
  status: BookingStatus;
  seats: string[];
  paymentMethod: string;
}

export interface BookingWithEvent extends BookingRecord {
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
