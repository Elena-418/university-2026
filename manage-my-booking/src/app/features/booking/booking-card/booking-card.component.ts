// Ejercicio 2.4: Booking Card Component

import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Booking } from '@models/booking.model';
import { BookingStatusPipe } from '@shared/pipes/booking-status.pipe';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-booking-card',
  standalone: true,
  imports: [RouterLink, BookingStatusPipe, CurrencyPipe, DatePipe, MatCardModule],
  templateUrl: './booking-card.component.html',
  styleUrl: './booking-card.component.scss',
})
export class BookingCardComponent {
  @Input({ required: true }) booking!: Booking;
}
