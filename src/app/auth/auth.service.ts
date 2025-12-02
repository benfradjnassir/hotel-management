import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { delay, map } from 'rxjs/operators';

export interface LoginCredentials {
  email: string;
  password: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3000';
  private readonly tokenKey = 'auth_token';

  login(credentials: LoginCredentials): Observable<boolean> {
    const { email, password } = credentials;

    if (email === 'admin@example.com' && password === 'admin123') {
      localStorage.setItem(this.tokenKey, 'fake-jwt-token');
      return of(true).pipe(delay(400));
    }

    // Example of how a real backend call would look:
    // return this.http.post<{ token: string }>(`${this.apiUrl}/login`, credentials).pipe(
    //   map(response => {
    //     localStorage.setItem(this.tokenKey, response.token);
    //     return true;
    //   })
    // );

    return throwError(() => new Error('Invalid email or password'));
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem(this.tokenKey);
  }
}
