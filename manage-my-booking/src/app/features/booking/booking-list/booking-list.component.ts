// Ejercicio 2.4: Booking List Component

import { Component, inject, OnInit } from '@angular/core';
import { Booking } from '@models/booking.model';
import { BookingService } from '@core/services/booking.service';
import { BookingCardComponent } from '../booking-card/booking-card.component';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-booking-list',
  standalone: true,
  imports: [BookingCardComponent, MatButtonModule],
  templateUrl: './booking-list.component.html',
  styleUrl: './booking-list.component.scss',
})
export class BookingListComponent implements OnInit {
  private bookingService = inject(BookingService);

  bookings: Booking[] = [];

  ngOnInit(): void {
    this.bookings = this.bookingService.getAll();
  }
}
