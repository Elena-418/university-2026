// Ejercicio 2.3: Feature - Home

import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '@core/services/auth.service';
import { take } from 'rxjs';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  pnr = '';
  email = '';

  async onSearch(): Promise<void> {
    if (this.pnr && this.email) {
      this.auth.login(this.pnr, this.email).pipe(
        take(1)
      ).subscribe(() => this.router.navigate(['/booking', this.pnr.toUpperCase()]));
    }
  }
}
