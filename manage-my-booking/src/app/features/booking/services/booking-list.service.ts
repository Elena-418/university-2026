import { Router } from '@angular/router';
import { inject, Injectable, signal } from '@angular/core';
import { BookingService } from '@core/services/booking.service';
import { BookingListDto } from '@models/booking.dto';
import { Booking } from '@models/booking.model';
import { BehaviorSubject, catchError, finalize, map, Observable, of, switchMap, tap } from 'rxjs';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';

@Injectable({
  providedIn: 'root'
})
export class BookingListService {
  private _bookingService = inject(BookingService);
  private _router = inject(Router);

  //private _bookings = signal<BookingListDto[]>([]);
  private _filters = signal<string | null>(null);
  private _loading = signal<boolean>(false);
  private _error = signal<string | null>(null);

  bookings = toSignal(toObservable(this._filters).pipe(
    map(filters => filters?.trim().toLowerCase()),
    tap(() => this._loading.set(true)),
    switchMap((filters) => this._bookingService.getAll()),
    map(bookings => bookings as BookingListDto[]),
    //tap(bookings => this._bookings.set(bookings)),
    catchError(error => {
      this._error.set(error);
      //this._bookings.set([]);
      return of([]);
    }),
    finalize(() => this._loading.set(false))
    //filters
      /*return filters ? this._bookings$.pipe(
        map(bookings => bookings.filter(b => {
          return b.pnr.toLowerCase().includes(filters) ||
          b.status.toLowerCase().includes(filters) ||
          b.flights.some(f =>
          f.origin.toLowerCase().includes(filters) ||
          f.destination.toLowerCase().includes(filters)
        )
        }))) : this._bookings$
    })*/
  ));

  loading = this._loading.asReadonly();
  error = this._error.asReadonly();

  /*loadBookings(): Observable<Booking[]> {
    this._loading$.next(true);
    return this._bookingService.getAll().pipe(
      map(bookings => bookings as BookingListDto[]),
      tap(bookings => this._bookings$.next(bookings)),
      catchError(error => {
        this._error$.next(error);
        this._bookings$.next([]);
        return of(error);
      }),
      finalize(() => this._loading.set(false))
    );
  }*/

  setFilters(filters: string | null): void {
    this._filters.set(filters);
     /* */
  }

  goToBookingDetails(booking: BookingListDto): void {
    //almacenar status, etc
    this._router.navigateByUrl('/booking/' + booking.pnr);
  }

}
