// Ejercicio 2.4: Booking Card Component

import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Booking } from '@models/booking.model';
import { BookingStatusPipe } from '@shared/pipes/booking-status.pipe';
import { CurrencyPipe, DatePipe } from '@angular/common';

@Component({
  selector: 'app-booking-card',
  standalone: true,
  imports: [RouterLink, BookingStatusPipe, CurrencyPipe, DatePipe],
  template: `
    <div class="booking-card" [routerLink]="['/booking', booking.code]">
      <div class="booking-card__header">
        <span class="booking-card__code">{{ booking.code }}</span>
        <span class="booking-card__status booking-card__status--{{ booking.status }}">
          @switch (booking.status) {
            @case ('confirmed') { ✅ }
            @case ('pending') { ⏳ }
            @case ('cancelled') { ❌ }
            @case ('checked-in') { ✈️ }
          }
          {{ booking.status | bookingStatus }}
        </span>
      </div>

      <div class="booking-card__body">
        @if (booking.flights.length > 0) {
          <div class="booking-card__route">
            <span>{{ booking.flights[0].origin }}</span>
            <span class="booking-card__arrow">→</span>
            <span>{{ booking.flights[0].destination }}</span>
          </div>
          <div class="booking-card__date">
            {{ booking.flights[0].departureDate | date: 'dd MMM yyyy, HH:mm' : '' : 'es' }}
          </div>
        }
        <div class="booking-card__passengers">
          {{ booking.passengers.length }} pasajero{{ booking.passengers.length !== 1 ? 's' : '' }}
        </div>
      </div>

      <div class="booking-card__footer">
        <span class="booking-card__price">{{ booking.totalPrice | currency: 'EUR' : 'symbol' }}</span>
        <span class="booking-card__link">Ver detalle →</span>
      </div>
    </div>
  `,
  styleUrl: './booking-card.component.scss',
})
export class BookingCardComponent {
  @Input({ required: true }) booking!: Booking;
}
