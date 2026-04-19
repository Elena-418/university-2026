// Ejercicio 1.2: Utility Types

import { Booking, Passenger } from './booking.model';

export type CreateBookingDto = Omit<Booking, 'id' | 'code' | 'createdAt'>;

export type UpdateBookingDto = Partial<Pick<Booking, 'status' | 'passengers'>>;

export type BookingSummary = Pick<Booking, 'code' | 'status' | 'totalPrice'>;

export type PassengerContact = Pick<Passenger, 'firstName' | 'lastName' | 'email'>;
