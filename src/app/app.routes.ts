/**
 * app.routes.ts
 * ─────────────────────────────────────────────────────────────
 * Top-level route configuration.
 * All feature modules are LAZY-LOADED (loadComponent / loadChildren)
 * so initial bundle stays small — Angular only loads a feature's
 * code when the user first navigates to that route.
 * ─────────────────────────────────────────────────────────────
 */
import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { pantryResolver } from './features/pantry/pantry.resolver';

export const routes: Routes = [
  // Default redirect to pantry dashboard
  { path: '', redirectTo: '/pantry', pathMatch: 'full' },

  // ── Pantry (protected by auth guard, data pre-fetched via resolver) ──
  {
    path: 'pantry',
    loadComponent: () =>
      import('./features/pantry/pantry.component').then(m => m.PantryComponent),
    canActivate: [authGuard],          // Guard: redirects to /login if not authenticated
    resolve: { pantryData: pantryResolver }, // Resolver: pre-fetches ingredient list
    title: 'My Pantry — PantryChef',
  },

  // ── AI Recipe Generator (lazy-loaded feature module) ──
  {
    path: 'recipes',
    loadComponent: () =>
      import('./features/recipes/recipes.component').then(m => m.RecipesComponent),
    canActivate: [authGuard],
    title: 'Recipes — PantryChef',
    children: [
      {
        path: ':id',
        loadComponent: () =>
          import('./features/recipes/components/recipe-detail/recipe-detail.component')
            .then(m => m.RecipeDetailComponent),
        title: 'Recipe Detail — PantryChef',
      },
    ],
  },

  // ── Meal Planner ──
  {
    path: 'planner',
    loadComponent: () =>
      import('./features/meal-planner/meal-planner.component')
        .then(m => m.MealPlannerComponent),
    canActivate: [authGuard],
    title: 'Meal Planner — PantryChef',
  },

  // ── Smart Grocery List ──
  {
    path: 'grocery',
    loadComponent: () =>
      import('./features/grocery-list/grocery-list.component')
        .then(m => m.GroceryListComponent),
    canActivate: [authGuard],
    title: 'Grocery List — PantryChef',
  },

  // ── User Profile & Preferences ──
  {
    path: 'profile',
    loadComponent: () =>
      import('./features/profile/profile.component').then(m => m.ProfileComponent),
    canActivate: [authGuard],
    title: 'Profile — PantryChef',
  },

  // ── Auth page (public — no guard) ──
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/auth.component').then(m => m.AuthComponent),
    title: 'Sign In — PantryChef',
  },

  // ── Catch-all: redirect unknown routes to pantry ──
  { path: '**', redirectTo: '/pantry' },
];
