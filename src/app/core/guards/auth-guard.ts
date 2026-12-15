import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth';

/**
 * Angular's Guard feature for permissions.
 * It is designed to redirect a logged-in user to a specific route.
 *
 * @param {ActivatedRouteSnapshot} route
 * @param {RouterStateSnapshot} state
 * @returns {UrlTree | boolean}
 */
export const authGuard: CanActivateFn = (route, state) => {

  const  authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuthenticated()) {
    return true;
  }

  /**
   * Angular recommendation: use `createUrlTree`.
   * When it's a redirect, don't use `navigate`.
   * Responsibilities are clearly assigned.
   */
  return router.createUrlTree(['/login'])
};
