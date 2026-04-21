// Ejercicio 2.7: Routing Completo

import { Routes } from '@angular/router';
import { authGuard } from '@core/guards/auth.guard';
import { bookingResolver } from './features/booking/booking.resolver';
import { HomeComponent } from './features/home/home.component';
import { HomeLayoutComponent } from '@shared/layouts/home-layout/home-layout.component';
import { BookingLayoutComponent } from '@shared/layouts/booking-layout/booking-layout.component';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'home'
  },
  {
    path: 'home',
    component: HomeLayoutComponent,
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/home/home.component').then(m => m.HomeComponent),
      }
    ]
    
  },
  {
    path: 'booking',
    component: BookingLayoutComponent,
    canActivate: [authGuard],
    children:[
      {
        path: 'list',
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
    ]
  },{
    path: '**',
    loadComponent: () =>
      import('./shared/components/not-found/not-found.component').then(
        m => m.NotFoundComponent
      ),
  },
];
