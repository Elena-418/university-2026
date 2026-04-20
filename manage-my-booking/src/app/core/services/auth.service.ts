import { Injectable } from '@angular/core';

const TOKEN_KEY = 'auth_token';

@Injectable({ providedIn: 'root' })
export class AuthService {

  async login(pnr: string, email: string): Promise<void> {
    const token = btoa(JSON.stringify({ pnr: pnr.toUpperCase(), email }));
    localStorage.setItem(TOKEN_KEY, token);
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem(TOKEN_KEY);
  }
}
