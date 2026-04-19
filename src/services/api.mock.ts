// Ejercicio 1.6: Async/Await

import { Booking, Passenger } from '../models/booking.model';

const delay = (ms: number) => new Promise<void>(r => setTimeout(r, ms));

const mockBookings: Booking[] = [
  {
    id: 'abc123',
    code: 'ABC123',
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

export async function fetchBooking(code: string): Promise<Booking> {
  await delay(500);
  const booking = mockBookings.find(b => b.code === code);
  if (!booking) {
    throw new Error(`Booking with code ${code} not found`);
  }
  return booking;
}

export async function fetchPassengers(bookingCode: string): Promise<Passenger[]> {
  await delay(300);
  const booking = mockBookings.find(b => b.code === bookingCode);
  if (!booking) {
    throw new Error(`Booking with code ${bookingCode} not found`);
  }
  return booking.passengers;
}

export async function getCompleteBookingData(code: string): Promise<{ booking: Booking; passengers: Passenger[] }> {
  try {
    const booking = await fetchBooking(code);
    const passengers = await fetchPassengers(code);
    return { booking, passengers };
  } catch (error) {
    console.error('Error fetching booking data:', error);
    throw error;
  } finally {
    console.log(`getCompleteBookingData finished for code: ${code}`);
  }
}

export async function fetchMultipleBookings(codes: string[]): Promise<Booking[]> {
  return Promise.all(codes.map(code => fetchBooking(code)));
}
