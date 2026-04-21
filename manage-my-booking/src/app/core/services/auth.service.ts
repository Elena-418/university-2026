import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

const TOKEN_KEY = 'auth_token';

@Injectable({ providedIn: 'root' })
export class AuthService {

  login(pnr: string, email: string): Observable<string> {
    const token = btoa(JSON.stringify({ pnr: pnr.toUpperCase(), email }));
    localStorage.setItem(TOKEN_KEY, token);
    return of(token)
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem(TOKEN_KEY);
  }
}
