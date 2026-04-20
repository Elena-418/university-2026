// Ejercicio 2.7: Routing Completo

import { Routes } from '@angular/router';
import { authGuard } from '@core/guards/auth.guard';
import { bookingResolver } from './features/booking/booking.resolver';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'home'
  },
  {
    path: 'home',
    loadComponent: () =>
      import('./features/home/home.component').then(m => m.HomeComponent),
  },
  {
    path: 'booking',
    canActivate: [authGuard],
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/booking/booking-list/booking-list.component').then(
            m => m.BookingListComponent
          ),
      },
      {
        path: ':pnr',
        loadComponent: () =>
          import('./features/booking/booking-detail/booking-detail.component').then(
            m => m.BookingDetailComponent
          ),
        resolve: { booking: bookingResolver },
      },
    ],
  },
  {
    path: '**',
    loadComponent: () =>
      import('./shared/components/not-found/not-found.component').then(
        m => m.NotFoundComponent
      ),
  },
];
