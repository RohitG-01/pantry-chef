/**
 * app.config.ts
 * ─────────────────────────────────────────────────────────────
 * Root application configuration (Angular 19 standalone API).
 * Registers global providers once here instead of NgModule.
 *  - provideRouter         : sets up lazy-loaded routes + transitions
 *  - provideHttpClient     : enables HttpClient with interceptors
 *  - provideAnimationsAsync: enables Angular animations (async)
 * ─────────────────────────────────────────────────────────────
 */
import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withViewTransitions, withRouterConfig } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { routes } from './app.routes';
import { loadingInterceptor } from './core/interceptors/loading.interceptor';
import { authInterceptor } from './core/interceptors/auth.interceptor';
import { errorInterceptor } from './core/interceptors/error.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    // Zone-based change detection — coalesces multiple events per tick for performance
    provideZoneChangeDetection({ eventCoalescing: true }),

    // Router with View Transitions API for smooth page animations
    provideRouter(
      routes,
      withViewTransitions(),
      withRouterConfig({ paramsInheritanceStrategy: 'always' })
    ),

    // HTTP client with functional interceptors (loading spinner, auth token, error handling)
    provideHttpClient(
      withInterceptors([authInterceptor, loadingInterceptor, errorInterceptor])
    ),

    // Async animation provider (tree-shaking friendly)
    provideAnimationsAsync(),
  ],
};
