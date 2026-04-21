// Ejercicio 2.6: BookingStatusPipe

import { Pipe, PipeTransform } from '@angular/core';
import { BookingStatus } from '@core/models/booking.model';

const STATUS_LABELS: Record<BookingStatus, string> = {
  confirmed: 'Confirmada',
  pending: 'Pendiente',
  cancelled: 'Cancelada',
  'checked-in': 'Check-in realizado',
};

@Pipe({
  name: 'bookingStatus',
  standalone: true,
})
export class BookingStatusPipe implements PipeTransform {
  transform(value: BookingStatus): string {
    return STATUS_LABELS[value] ?? value;
  }
}
