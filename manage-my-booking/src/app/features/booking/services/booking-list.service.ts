import { Router } from '@angular/router';
import { inject, Injectable } from '@angular/core';
import { BookingService } from '@core/services/booking.service';
import { BookingListDto } from '@models/booking.dto';
import { Booking } from '@models/booking.model';
import { BehaviorSubject, catchError, finalize, map, Observable, of, switchMap, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BookingListService {
  private _bookingService = inject(BookingService);
  private _router = inject(Router);

  private _bookings$ = new BehaviorSubject<BookingListDto[]>([]);
  private _filters$ = new BehaviorSubject<string | null>(null);
  private _loading$ = new BehaviorSubject<boolean>(false);
  private _error$ = new BehaviorSubject<string | null>(null);

  bookings$ = this._filters$.pipe(
    map(filters => filters?.trim().toLowerCase()),
    switchMap(filters => {
      return filters ? this._bookings$.pipe(
        map(bookings => bookings.filter(b => {
          return b.pnr.toLowerCase().includes(filters) ||
          b.status.toLowerCase().includes(filters) ||
          b.flights.some(f =>
          f.origin.toLowerCase().includes(filters) ||
          f.destination.toLowerCase().includes(filters)
        )
        }))) : this._bookings$
    })
    );

  loading$ = this._loading$.asObservable();
  error$ = this._error$.asObservable();

  loadBookings(): Observable<Booking[]> {
    this._loading$.next(true);
    return this._bookingService.getAll().pipe(
      map(bookings => bookings as BookingListDto[]),
      tap(bookings => this._bookings$.next(bookings)),
      catchError(error => {
        this._error$.next(error);
        this._bookings$.next([]);
        return of(error);
      }),
      finalize(() => this._loading$.next(false))
    );
  }

  setFilters(filters: string | null): void {
    this._filters$.next(filters);
     /* */
  }

  goToBookingDetails(booking: BookingListDto): void {
    //almacenar status, etc
    this._router.navigateByUrl('/booking/' + booking.pnr);
  }

}
