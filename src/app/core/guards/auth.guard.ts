/**
 * auth.guard.ts — Route guard (functional style, Angular 19)
 * Demonstrates: CanActivateFn, inject() inside functions, router redirect
 * Protects routes that require authentication.
 */
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (_route, _state) => {
  const auth   = inject(AuthService);
  const router = inject(Router);

  // If authenticated: allow navigation; otherwise redirect to login
  if (auth.isAuthenticated()) {
    return true;
  }
  return router.createUrlTree(['/login']);
};
