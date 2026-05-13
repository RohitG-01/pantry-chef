/**
 * error.interceptor.ts — Global HTTP error handling
 * Demonstrates: catchError, HttpErrorResponse, toast notifications
 */
import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { ToastService } from '../services/toast.service';
import { AuthService } from '../services/auth.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const toast = inject(ToastService);
  const auth  = inject(AuthService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      // Handle specific HTTP error codes with user-friendly messages
      switch (error.status) {
        case 401: auth.logout(); toast.error('Session expired. Please login again.'); break;
        case 403: toast.error('You do not have permission to do that.'); break;
        case 429: toast.error('Too many requests — please slow down.'); break;
        case 500: toast.error('Server error. Please try again later.'); break;
        default:  toast.error(error.message || 'An unexpected error occurred.'); break;
      }
      return throwError(() => error);
    })
  );
};
