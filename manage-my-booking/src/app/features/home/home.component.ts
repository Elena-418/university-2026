// Ejercicio 2.3: Feature - Home

import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="home">
      <div class="home__hero">
        <h1 class="home__title">Gestiona tu reserva</h1>
        <p class="home__subtitle">Introduce tu código de reserva (PNR) y email para acceder a tu vuelo.</p>
      </div>

      <form class="home__form" (ngSubmit)="onSearch()" #searchForm="ngForm">
        <div class="home__field">
          <label for="pnr" class="home__label">Código de reserva (PNR)</label>
          <input
            id="pnr"
            type="text"
            class="home__input"
            [class.home__input--error]="pnrInput.touched && pnrInput.invalid"
            placeholder="Ej: ABC123"
            name="pnr"
            [(ngModel)]="pnr"
            #pnrInput="ngModel"
            required
            minlength="6"
            maxlength="6"
          />
          @if (pnrInput.touched && pnrInput.errors?.['required']) {
            <span class="home__error">El PNR es obligatorio.</span>
          }
          @if (pnrInput.touched && pnrInput.errors?.['minlength']) {
            <span class="home__error">El PNR debe tener 6 caracteres.</span>
          }
        </div>

        <div class="home__field">
          <label for="email" class="home__label">Email</label>
          <input
            id="email"
            type="email"
            class="home__input"
            [class.home__input--error]="emailInput.touched && emailInput.invalid"
            placeholder="correo@ejemplo.com"
            name="email"
            [(ngModel)]="email"
            #emailInput="ngModel"
            required
            email
          />
          @if (emailInput.touched && emailInput.errors?.['required']) {
            <span class="home__error">El email es obligatorio.</span>
          }
          @if (emailInput.touched && emailInput.errors?.['email']) {
            <span class="home__error">Introduce un email válido.</span>
          }
        </div>

        <button type="submit" class="home__button" [disabled]="searchForm.invalid">
          Buscar reserva
        </button>
      </form>
    </div>
  `,
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  pnr = '';
  email = '';

  constructor(private router: Router) {}

  onSearch(): void {
    if (this.pnr && this.email) {
      this.router.navigate(['/booking', this.pnr.toUpperCase()]);
    }
  }
}
