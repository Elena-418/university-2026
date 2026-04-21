// Ejercicio 1.4 + 2.5: BookingService (Angular Injectable)

import { Injectable } from '@angular/core';
import { Booking } from '@core/models/booking.model';
import { delay, Observable, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class BookingService {
  private _items: Booking[] = [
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
    {
      id: 'def456',
      pnr: 'DEF456',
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

  getAll(): Observable<Booking[]> {
    return of(this._items).pipe(
      delay(1000)
    );
  }

  getByPnr(pnr: string): Observable<Booking | undefined> {
    return of(this._items.find(b => b.pnr === pnr)).pipe(
      delay(1000)
    );
  }

}
