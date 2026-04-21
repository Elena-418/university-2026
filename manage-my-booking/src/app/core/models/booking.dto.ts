// Ejercicio 1.2: Utility Types

import { Booking, Passenger } from './booking.model';

export type BookingListDto = Omit<Booking, 'id' | 'createdAt'>; 

export type CreateBookingDto = Omit<Booking, 'id' | 'pnr' | 'createdAt'>;

export type UpdateBookingDto = Partial<Pick<Booking, 'status' | 'passengers'>>;

export type BookingSummary = Pick<Booking, 'pnr' | 'status' | 'totalPrice'>;

export type PassengerContact = Pick<Passenger, 'firstName' | 'lastName' | 'email'>;
