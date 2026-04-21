// Ejercicio 2.9: Booking Detail (usa resolver)

import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DatePipe, CurrencyPipe, UpperCasePipe } from '@angular/common';
import { Booking } from '@core/models/booking.model';
import { BookingStatusPipe } from '@shared/pipes/booking-status.pipe';
import { FlightDurationPipe } from '@shared/pipes/flight-duration.pipe';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';

@Component({
  selector: 'app-booking-detail',
  standalone: true,
  imports: [DatePipe, CurrencyPipe, UpperCasePipe, BookingStatusPipe, FlightDurationPipe, MatCardModule, MatDividerModule],
  templateUrl: './booking-detail.component.html',
  styleUrl: './booking-detail.component.scss',
})
export class BookingDetailComponent {
  private route = inject(ActivatedRoute);

  booking: Booking | undefined = this.route.snapshot.data['booking'];

  flightDuration(flight: { departureDate: Date; arrivalDate: Date }): number {
    return Math.round(
      (new Date(flight.arrivalDate).getTime() - new Date(flight.departureDate).getTime()) / 60000
    );
  }
}
