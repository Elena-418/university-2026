import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="not-found">
      <h1 class="not-found__code">404</h1>
      <p class="not-found__msg">Página no encontrada.</p>
      <a routerLink="/" class="not-found__link">Volver al inicio</a>
    </div>
  `,
  styles: [`
    .not-found {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 60vh;
      gap: 1rem;
      text-align: center;
      &__code { font-size: 6rem; font-weight: 900; color: #e2001a; margin: 0; }
      &__msg { font-size: 1.25rem; color: #555; margin: 0; }
      &__link { color: #e2001a; font-weight: 600; text-decoration: none; }
    }
  `],
})
export class NotFoundComponent {}
