// Ejercicio 1.4 + 2.5: BookingService (Angular Injectable)

import { Injectable } from '@angular/core';
import { Booking, BookingStatus } from '@models/booking.model';
import { CreateBookingDto } from '@models/booking.dto';
import {
  getConfirmedBookings,
  calculateTotalRevenue,
  getPassengerEmails,
  findMostExpensiveBooking,
  groupBookingsByStatus,
  hasMinorPassengers,
} from '@core/booking.utils';
import { fetchBooking, fetchMultipleBookings } from './api.mock';

@Injectable({ providedIn: 'root' })
export class BookingService {
  private _items: Booking[] = [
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
    {
      id: 'def456',
      code: 'DEF456',
      flights: [
        {
          flightNumber: 'VY5678',
          origin: 'MAD',
          destination: 'PMI',
          departureDate: new Date('2026-06-20T14:30:00'),
          arrivalDate: new Date('2026-06-20T16:00:00'),
          price: 145.5,
        },
      ],
      passengers: [
        {
          id: 'p2',
          firstName: 'Carlos',
          lastName: 'Martínez',
          email: 'carlos.m@email.com',
          dateOfBirth: new Date('1985-07-22'),
          documentType: 'passport',
          documentNumber: 'AAB123456',
        },
        {
          id: 'p3',
          firstName: 'Laura',
          lastName: 'Martínez',
          email: 'laura.m@email.com',
          dateOfBirth: new Date('2015-01-10'),
          documentType: 'passport',
          documentNumber: 'AAB123457',
        },
      ],
      status: 'pending',
      totalPrice: 291.0,
      createdAt: new Date('2026-04-10'),
    },
  ];

  // --- CRUD ---

  getAll(): Booking[] {
    return this._items;
  }

  async getByCode(code: string): Promise<Booking | undefined> {
    try {
      return await fetchBooking(code);
    } catch {
      return this._items.find(b => b.code === code);
    }
  }

  async create(data: CreateBookingDto): Promise<Booking> {
    const booking: Booking = {
      ...data,
      id: this.generateId(),
      code: this.generatePNR(),
      createdAt: new Date(),
    };
    this._items = [...this._items, booking];
    return booking;
  }

  async cancel(code: string): Promise<Booking | undefined> {
    const booking = this._items.find(b => b.code === code);
    if (!booking) return undefined;
    const updated: Booking = { ...booking, status: 'cancelled' as BookingStatus };
    this._items = this._items.map(b => (b.code === code ? updated : b));
    return updated;
  }

  // --- Funciones de dominio reutilizadas de M1 ---

  getConfirmed(): Booking[] {
    return getConfirmedBookings(this._items);
  }

  totalRevenue(): number {
    return calculateTotalRevenue(this._items);
  }

  passengerEmails(code: string): string[] {
    const booking = this._items.find(b => b.code === code);
    return booking ? getPassengerEmails(booking) : [];
  }

  mostExpensive(): Booking | undefined {
    return findMostExpensiveBooking(this._items);
  }

  byStatus() {
    return groupBookingsByStatus(this._items);
  }

  hasMinors(code: string): boolean {
    const booking = this._items.find(b => b.code === code);
    return booking ? hasMinorPassengers(booking) : false;
  }

  fetchMultiple(codes: string[]): Promise<Booking[]> {
    return fetchMultipleBookings(codes);
  }

  // --- Helpers privados ---

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).slice(2);
  }

  private generatePNR(): string {
    return Math.random().toString(36).slice(2, 8).toUpperCase();
  }
}
