import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  AuthUser,
  LoginPayload,
  LoginResponse,
  UserRole,
} from '../models/auth.model';
import { NotificationService } from './notification.service';

const TOKEN_STORAGE_KEY = 'ecotrack_token';
const USER_STORAGE_KEY = 'ecotrack_user';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly notificationService = inject(NotificationService);
  private readonly authUrl = `${environment.apiUrl}/auth`;

  private readonly tokenState = signal<string | null>(this.readStoredToken());
  private readonly userState = signal<AuthUser | null>(this.readStoredUser());

  readonly token = this.tokenState.asReadonly();
  readonly currentUser = this.userState.asReadonly();

  readonly isAuthenticated = computed(
    () => Boolean(this.tokenState() && this.userState()),
  );

  readonly isManager = computed(
    () => this.userState()?.role === 'MANAGER',
  );

  readonly isDriver = computed(
    () => this.userState()?.role === 'DRIVER',
  );

  login(payload: LoginPayload): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.authUrl}/login`, payload).pipe(
      tap((response) => {
        this.saveSession(response.accessToken, response.user);
        this.notificationService.showSuccess(
          `Bienvenue ${response.user.name} (${response.user.role})`,
        );
      }),
    );
  }

  logout(notify = true): void {
    this.clearSession();
    if (notify) {
      this.notificationService.showInfo('Vous avez été déconnecté.');
    }
    this.router.navigate(['/login']);
  }

  clearSession(): void {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    localStorage.removeItem(USER_STORAGE_KEY);
    this.tokenState.set(null);
    this.userState.set(null);
  }

  hasRole(allowedRoles: UserRole[]): boolean {
    const role = this.userState()?.role;
    return Boolean(role && allowedRoles.includes(role));
  }

  private saveSession(token: string, user: AuthUser): void {
    localStorage.setItem(TOKEN_STORAGE_KEY, token);
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
    this.tokenState.set(token);
    this.userState.set(user);
  }

  private readStoredToken(): string | null {
    try {
      return localStorage.getItem(TOKEN_STORAGE_KEY);
    } catch {
      return null;
    }
  }

  private readStoredUser(): AuthUser | null {
    try {
      const raw = localStorage.getItem(USER_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as AuthUser) : null;
    } catch {
      return null;
    }
  }
}
