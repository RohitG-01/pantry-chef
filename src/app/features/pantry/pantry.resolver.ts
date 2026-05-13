/**
 * pantry.resolver.ts — Pre-fetches pantry data before route activates
 * Demonstrates: ResolveFn (functional resolver, Angular 15+)
 * The resolved data is available in the component via ActivatedRoute.snapshot.data.pantryData
 */
import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { PantryStore } from '../../store/pantry.store';

// ResolveFn can return any type — here we return void since the store handles the data
export const pantryResolver: ResolveFn<void> = (_route, _state) => {
  const store = inject(PantryStore);
  // In production: return an Observable/Promise from an HTTP service
  // The router waits for it to complete before rendering the component
  store.setLoading(true);
  // Simulate async fetch (replace with real API)
  return new Promise(resolve => setTimeout(() => { store.setLoading(false); resolve(); }, 300));
};
