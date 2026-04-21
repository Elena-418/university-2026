import { Component, EventEmitter, Output, OnInit, inject, DestroyRef } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { BookingListService } from '../services/booking-list.service';
import { debounceTime, from } from 'rxjs';

@Component({
  selector: 'app-booking-search',
  standalone: true,
  imports: [MatFormFieldModule, MatInputModule, MatIconModule, MatButtonModule, ReactiveFormsModule],
  templateUrl: './booking-search.component.html',
  styleUrl: './booking-search.component.scss',
})
export class BookingSearchComponent implements OnInit {
  private _destroy = inject(DestroyRef);
  private _bookingService = inject(BookingListService);

  searchTerm = new FormControl('');

  ngOnInit(): void {
    this.searchTerm.valueChanges.pipe(
      debounceTime(300),
      takeUntilDestroyed(this._destroy),
    ).subscribe(search => {
      this._bookingService.setFilters(search);
    });
  }

  clear(): void {
    this.searchTerm.reset();
  }
}
