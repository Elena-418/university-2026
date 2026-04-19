// Ejercicio 2.4: Booking List Component

import { Component, inject, OnInit } from '@angular/core';
import { Booking } from '@models/booking.model';
import { BookingService } from '@core/services/booking.service';
import { BookingCardComponent } from '../booking-card/booking-card.component';

@Component({
  selector: 'app-booking-list',
  standalone: true,
  imports: [BookingCardComponent],
  template: `
    <div class="booking-list">
      <h2 class="booking-list__title">Mis Reservas</h2>

      <div class="booking-list__grid">
        @for (booking of bookings; track booking.id) {
          <app-booking-card [booking]="booking" />
        } @empty {
          <div class="booking-list__empty">
            <p>No tienes reservas activas.</p>
            <a href="/" class="booking-list__cta">Buscar reserva</a>
          </div>
        }
      </div>
    </div>
  `,
  styleUrl: './booking-list.component.scss',
})
export class BookingListComponent implements OnInit {
  private bookingService = inject(BookingService);

  bookings: Booking[] = [];

  ngOnInit(): void {
    this.bookings = this.bookingService.getAll();
  }
}
