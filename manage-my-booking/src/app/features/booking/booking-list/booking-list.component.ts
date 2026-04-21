// Ejercicio 2.4: Booking List Component

import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { BookingCardComponent } from '../booking-card/booking-card.component';
import { MatButtonModule } from '@angular/material/button';
import { BookingListService } from '../services/booking-list.service';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { BookingSearchComponent } from '../booking-search/booking-search.component';


@Component({
  selector: 'app-booking-list',
  standalone: true,
  imports: [BookingCardComponent, MatButtonModule, MatProgressSpinnerModule, BookingSearchComponent],
  templateUrl: './booking-list.component.html',
  styleUrl: './booking-list.component.scss',
})
export class BookingListComponent implements OnInit {
  private _bookingService = inject(BookingListService);
  private _destroy = inject(DestroyRef);

  bookings = toSignal(this._bookingService.bookings$);
  loading = toSignal(this._bookingService.loading$);

  ngOnInit(): void {
    this._bookingService.loadBookings().pipe(
      takeUntilDestroyed(this._destroy),
    ).subscribe();
  }
}
