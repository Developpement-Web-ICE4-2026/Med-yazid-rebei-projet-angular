import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { UserRole } from '../models/auth.model';
import { AuthService } from '../services/auth.service';
import { NotificationService } from '../services/notification.service';

export const roleGuard: CanActivateFn = (route) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const notificationService = inject(NotificationService);

  const allowedRoles = (route.data['roles'] as UserRole[] | undefined) ?? [];
  if (allowedRoles.length === 0 || authService.hasRole(allowedRoles)) {
    return true;
  }

  notificationService.showError(
    'Accès refusé : droits insuffisants pour cette fonctionnalité.',
  );
  return router.createUrlTree(['/dashboard']);
};
