// Ejercicio 2.9: Booking Detail (usa resolver)

import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DatePipe, CurrencyPipe, UpperCasePipe } from '@angular/common';
import { Booking } from '@models/booking.model';
import { BookingStatusPipe } from '@shared/pipes/booking-status.pipe';
import { FlightDurationPipe } from '@shared/pipes/flight-duration.pipe';

@Component({
  selector: 'app-booking-detail',
  standalone: true,
  imports: [DatePipe, CurrencyPipe, UpperCasePipe, BookingStatusPipe, FlightDurationPipe],
  template: `
    <div class="detail">
      @if (booking) {
        <div class="detail__header">
          <h2 class="detail__code">Reserva {{ booking.code }}</h2>
          <span class="detail__status detail__status--{{ booking.status }}">
            {{ booking.status | bookingStatus }}
          </span>
        </div>

        <section class="detail__section">
          <h3>Vuelos</h3>
          @for (flight of booking.flights; track flight.flightNumber) {
            <div class="detail__flight">
              <span class="detail__flight-num">{{ flight.flightNumber }}</span>
              <span>{{ flight.origin }} → {{ flight.destination }}</span>
              <span>{{ flight.departureDate | date: 'dd/MM/yyyy HH:mm' }}</span>
              <span>Duración: {{ flightDuration(flight) | flightDuration }}</span>
              <span>{{ flight.price | currency: 'EUR' : 'symbol' }}</span>
            </div>
          }
        </section>

        <section class="detail__section">
          <h3>Pasajeros</h3>
          @for (p of booking.passengers; track p.id) {
            <div class="detail__passenger">
              <span>{{ p.firstName }} {{ p.lastName }}</span>
              <span>{{ p.email }}</span>
              <span>{{ p.documentType | uppercase }}: {{ p.documentNumber }}</span>
            </div>
          }
        </section>

        <div class="detail__total">
          Total: <strong>{{ booking.totalPrice | currency: 'EUR' : 'symbol' }}</strong>
        </div>
      } @else {
        <p class="detail__not-found">Reserva no encontrada.</p>
      }
    </div>
  `,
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
