/**
 * loading.service.ts — Global HTTP loading state
 * Demonstrates: signal(), reference counting for concurrent requests
 */
import { Injectable, signal, computed } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class LoadingService {
  // Count concurrent in-flight requests (not just a boolean)
  private _count = signal(0);

  // Expose read-only derived signal to templates
  readonly isLoading = computed(() => this._count() > 0);

  /** Called by loading interceptor when a request starts */
  increment(): void { this._count.update(c => c + 1); }

  /** Called by loading interceptor when a request finishes */
  decrement(): void { this._count.update(c => Math.max(0, c - 1)); }
}
