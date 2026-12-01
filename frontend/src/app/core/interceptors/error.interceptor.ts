import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { NotificationService } from '../services/notification.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const notificationService = inject(NotificationService);
  const authService = inject(AuthService);
  const router = inject(Router);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      const message = extractErrorMessage(error);

      if (error.status === 401 && !req.url.includes('/auth/login')) {
        authService.clearSession();
        notificationService.showError('Session expirée. Veuillez vous reconnecter.');
        router.navigate(['/login']);
      } else {
        notificationService.showError(message);
      }

      return throwError(() => error);
    }),
  );
};

function extractErrorMessage(error: HttpErrorResponse): string {
  if (error.status === 0) {
    return 'Serveur API inaccessible. Vérifiez que le backend NestJS est démarré.';
  }

  const serverMessage = error.error?.message;
  if (Array.isArray(serverMessage)) {
    return serverMessage.join(' · ');
  }
  if (typeof serverMessage === 'string' && serverMessage.trim().length > 0) {
    return serverMessage;
  }

  if (error.status === 403) {
    return 'Accès refusé : cette action nécessite le rôle Gestionnaire (MANAGER).';
  }
  if (error.status === 404) {
    return 'Ressource demandée introuvable.';
  }

  return `Erreur HTTP ${error.status}`;
}
