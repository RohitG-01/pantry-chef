/**
 * auth.service.ts — Authentication & session management
 * Demonstrates: signal(), computed(), effect(), Injectable
 */
import { Injectable, signal, computed, effect, inject } from '@angular/core';
import { Router } from '@angular/router';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  dietaryPreferences: string[];
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private router = inject(Router);

  // Writable signal — only mutated inside this service
  private _user = signal<User | null>(null);

  // Computed (derived, read-only) signals consumed by components
  readonly currentUser       = computed(() => this._user());
  readonly isAuthenticated   = computed(() => this._user() !== null);
  readonly userInitials      = computed(() => {
    const u = this._user();
    return u ? u.name.split(' ').map(n => n[0]).join('').toUpperCase() : '';
  });

  constructor() {
    // Effect: syncs signal state to localStorage automatically on every change
    effect(() => {
      const user = this._user();
      user
        ? localStorage.setItem('pc_user', JSON.stringify(user))
        : localStorage.removeItem('pc_user');
    });
  }

  /** Simulate login — replace with real API call */
  async login(email: string, _password: string): Promise<boolean> {
    await new Promise(r => setTimeout(r, 800));
    this._user.set({ id: 'usr_001', name: 'Alex Martinez', email, dietaryPreferences: [] });
    this.router.navigate(['/pantry']);
    return true;
  }

  logout(): void {
    this._user.set(null);
    this.router.navigate(['/login']);
  }

  restoreSession(): void {
    const stored = localStorage.getItem('pc_user');
    if (stored) this._user.set(JSON.parse(stored));
  }

  updatePreferences(prefs: Partial<User>): void {
    const user = this._user();
    if (user) this._user.set({ ...user, ...prefs });
  }
}
