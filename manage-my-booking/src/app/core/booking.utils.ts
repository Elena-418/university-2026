// Ejercicio 1.5: Array Methods

import { Booking, BookingStatus } from '@core/models/booking.model';

export function getConfirmedBookings(bookings: Booking[]): Booking[] {
  return bookings.filter(b => b.status === 'confirmed');
}

export function calculateTotalRevenue(bookings: Booking[]): number {
  return bookings.reduce((total, b) => total + b.totalPrice, 0);
}

export function getPassengerEmails(booking: Booking): string[] {
  return booking.passengers.map(p => p.email);
}

export function findMostExpensiveBooking(bookings: Booking[]): Booking | undefined {
  if (bookings.length === 0) return undefined;
  return bookings.reduce((max, b) => (b.totalPrice > max.totalPrice ? b : max));
}

export function groupBookingsByStatus(bookings: Booking[]): Record<BookingStatus, Booking[]> {
  const groups: Record<BookingStatus, Booking[]> = {
    confirmed: [],
    pending: [],
    cancelled: [],
    'checked-in': [],
  };
  for (const booking of bookings) {
    groups[booking.status].push(booking);
  }
  return groups;
}

export function hasMinorPassengers(booking: Booking): boolean {
  const now = new Date();
  return booking.passengers.some(p => {
    const ageDiff = now.getTime() - new Date(p.dateOfBirth).getTime();
    const age = Math.floor(ageDiff / (1000 * 60 * 60 * 24 * 365.25));
    return age < 18;
  });
}
