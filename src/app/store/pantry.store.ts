/**
 * pantry.store.ts — NgRx SignalStore for pantry state
 * ─────────────────────────────────────────────────────────────
 * Demonstrates: NgRx Signals (withState, withComputed, withMethods),
 * which is Angular 19's recommended state management for feature state.
 * Unlike Redux, no boilerplate actions/reducers — just typed state + methods.
 * ─────────────────────────────────────────────────────────────
 */
import { signalStore, withState, withComputed, withMethods, patchState } from '@ngrx/signals';
import { computed } from '@angular/core';

export type IngredientCategory = 'produce' | 'protein' | 'dairy' | 'pantry' | 'frozen' | 'beverages';
export type FreshnessStatus = 'fresh' | 'expiring-soon' | 'expired';

export interface Ingredient {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  category: IngredientCategory;
  expiryDate?: Date;
  addedAt: Date;
}

interface PantryState {
  ingredients: Ingredient[];
  selectedCategory: IngredientCategory | 'all';
  searchQuery: string;
  isLoading: boolean;
  error: string | null;
}

const initialState: PantryState = {
  ingredients: [],
  selectedCategory: 'all',
  searchQuery: '',
  isLoading: false,
  error: null,
};

export const PantryStore = signalStore(
  { providedIn: 'root' }, // Singleton store available app-wide

  // ── State slices (each becomes a signal automatically) ──
  withState(initialState),

  // ── Computed signals (memoized, update only when deps change) ──
  withComputed((store) => ({
    // Filter ingredients by selected category and search query
    filteredIngredients: computed(() => {
      let items = store.ingredients();
      if (store.selectedCategory() !== 'all') {
        items = items.filter(i => i.category === store.selectedCategory());
      }
      const q = store.searchQuery().toLowerCase();
      if (q) items = items.filter(i => i.name.toLowerCase().includes(q));
      return items;
    }),

    // Count how many items are expiring within 3 days
    expiringCount: computed(() => {
      const threshold = new Date();
      threshold.setDate(threshold.getDate() + 3);
      return store.ingredients().filter(i => i.expiryDate && i.expiryDate <= threshold).length;
    }),

    // Build a plain string array for the AI prompt
    ingredientNames: computed(() => store.ingredients().map(i => i.name)),

    // Group counts by category for the summary bar
    categoryStats: computed(() =>
      store.ingredients().reduce<Record<string, number>>((acc, i) => {
        acc[i.category] = (acc[i.category] || 0) + 1;
        return acc;
      }, {})
    ),
  })),

  // ── Methods (synchronous state mutations via patchState) ──
  withMethods((store) => ({
    addIngredient(ingredient: Omit<Ingredient, 'id' | 'addedAt'>): void {
      const newItem: Ingredient = {
        ...ingredient,
        id: crypto.randomUUID(),
        addedAt: new Date(),
      };
      // patchState does an immutable partial update
      patchState(store, { ingredients: [...store.ingredients(), newItem] });
    },

    removeIngredient(id: string): void {
      patchState(store, {
        ingredients: store.ingredients().filter(i => i.id !== id),
      });
    },

    updateIngredient(id: string, changes: Partial<Ingredient>): void {
      patchState(store, {
        ingredients: store.ingredients().map(i => i.id === id ? { ...i, ...changes } : i),
      });
    },

    setCategory(category: IngredientCategory | 'all'): void {
      patchState(store, { selectedCategory: category });
    },

    setSearchQuery(q: string): void {
      patchState(store, { searchQuery: q });
    },

    loadIngredients(items: Ingredient[]): void {
      patchState(store, { ingredients: items, isLoading: false });
    },

    setLoading(isLoading: boolean): void {
      patchState(store, { isLoading });
    },

    setError(error: string | null): void {
      patchState(store, { error });
    },
  }))
);
