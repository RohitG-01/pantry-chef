/**
 * auth.interceptor.ts — HTTP interceptor (functional style)
 * Demonstrates: HttpInterceptorFn, cloneRequest, inject() in interceptors
 * Automatically attaches auth token to every outgoing API request.
 */
import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const user = auth.currentUser();

  // Clone the request and attach Bearer token if user is logged in
  if (user) {
    const cloned = req.clone({
      setHeaders: { Authorization: `Bearer mock-token-${user.id}` },
    });
    return next(cloned);
  }
  return next(req);
};
