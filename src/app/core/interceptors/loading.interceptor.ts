/**
 * loading.interceptor.ts — Shows global spinner during HTTP requests
 * Demonstrates: HttpInterceptorFn, finalize() RxJS operator
 */
import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { finalize } from 'rxjs';
import { LoadingService } from '../services/loading.service';

export const loadingInterceptor: HttpInterceptorFn = (req, next) => {
  const loading = inject(LoadingService);
  loading.increment(); // Signal: request started
  return next(req).pipe(
    finalize(() => loading.decrement()) // Signal: request finished (success or error)
  );
};
