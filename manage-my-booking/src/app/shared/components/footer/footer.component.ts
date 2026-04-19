// Ejercicio 2.2: Layout Components - Footer

import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="footer">
      <div class="footer__content">
        <span class="footer__copy">&copy; {{ year }} Vueling Airlines. Todos los derechos reservados.</span>
        <nav class="footer__links">
          <a href="#" class="footer__link">Aviso legal</a>
          <a href="#" class="footer__link">Política de privacidad</a>
          <a href="#" class="footer__link">Cookies</a>
          <a href="#" class="footer__link">Accesibilidad</a>
        </nav>
      </div>
    </footer>
  `,
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  readonly year = new Date().getFullYear();
}
