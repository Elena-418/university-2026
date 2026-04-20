// Ejercicio 1.6: Async/Await

import { Booking } from '@models/booking.model';

const delay = (ms: number) => new Promise<void>(r => setTimeout(r, ms));

const mockBookings: Booking[] = [
  {
    id: 'abc123',
    pnr: 'ABC123',
    flights: [
      {
        flightNumber: 'VY1234',
        origin: 'BCN',
        destination: 'MAD',
        departureDate: new Date('2026-05-10T08:00:00'),
        arrivalDate: new Date('2026-05-10T09:05:00'),
        price: 89.99,
      },
    ],
    passengers: [
      {
        id: 'p1',
        firstName: 'Ana',
        lastName: 'García',
        email: 'ana.garcia@email.com',
        dateOfBirth: new Date('1990-03-15'),
        documentType: 'dni',
        documentNumber: '12345678A',
      },
    ],
    status: 'confirmed',
    totalPrice: 89.99,
    createdAt: new Date('2026-04-01'),
  },
];

export async function fetchBooking(pnr: string): Promise<Booking> {
  await delay(500);
  const booking = mockBookings.find(b => b.pnr === pnr);
  if (!booking) {
    throw new Error(`Booking with pnr ${pnr} not found`);
  }
  return booking;
}

export async function fetchMultipleBookings(pnrs: string[]): Promise<Booking[]> {
  return Promise.all(pnrs.map(pnr => fetchBooking(pnr)));
}
