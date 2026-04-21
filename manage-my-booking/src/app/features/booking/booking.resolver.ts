// Ejercicio 2.9: Booking Resolver

import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { Booking } from '@core/models/booking.model';
import { BookingService } from '@core/services/booking.service';

export const bookingResolver: ResolveFn<Booking | undefined> = (route) => {
  const bookingService = inject(BookingService);
  const pnr = route.paramMap.get('pnr') ?? '';
  return bookingService.getByPnr(pnr);
};
