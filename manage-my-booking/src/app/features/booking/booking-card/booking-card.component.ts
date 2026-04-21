// Ejercicio 2.4: Booking Card Component

import { Component, inject, Input } from '@angular/core';
import { BookingStatusPipe } from '@shared/pipes/booking-status.pipe';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { BookingListDto } from '@models/booking.dto';
import { BookingListService } from '../services/booking-list.service';

@Component({
  selector: 'app-booking-card',
  standalone: true,
  imports: [BookingStatusPipe, CurrencyPipe, DatePipe, MatCardModule],
  templateUrl: './booking-card.component.html',
  styleUrl: './booking-card.component.scss',
})
export class BookingCardComponent {
  private _bookingService = inject(BookingListService);
  @Input({ required: true }) booking!: BookingListDto;

  goToBooking() : void {
    this._bookingService.goToBookingDetails(this.booking);
  }
}
