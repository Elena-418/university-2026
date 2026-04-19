// Ejercicio 1.1: Tipos e Interfaces

export type BookingStatus = 'confirmed' | 'pending' | 'cancelled' | 'checked-in';

export type DocumentType = 'passport' | 'dni' | 'nie';

export interface Flight {
  flightNumber: string;
  origin: string;
  destination: string;
  departureDate: Date;
  arrivalDate: Date;
  price: number;
}

export interface Passenger {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  dateOfBirth: Date;
  documentType: DocumentType;
  documentNumber: string;
}

export interface Booking {
  readonly id: string;
  readonly code: string; // PNR
  flights: Flight[];
  passengers: Passenger[];
  status: BookingStatus;
  totalPrice: number;
  readonly createdAt: Date;
}
