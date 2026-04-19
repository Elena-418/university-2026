// Ejercicio 2.2: Layout Components - Header

import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="header">
      <div class="header__brand">
        <a routerLink="/" class="header__logo">
          <img src="/assets/vueling-logo.svg" alt="Vueling" width="120" />
          <span class="header__app-name">ManageMyBooking</span>
        </a>
      </div>
      <nav class="header__nav">
        <a routerLink="/" routerLinkActive="header__nav-link--active" [routerLinkActiveOptions]="{ exact: true }" class="header__nav-link">Home</a>
        <a routerLink="/booking" routerLinkActive="header__nav-link--active" class="header__nav-link">Mis Reservas</a>
      </nav>
    </header>
  `,
  styleUrl: './header.component.scss',
})
export class HeaderComponent {}
