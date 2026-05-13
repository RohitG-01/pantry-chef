/**
 * sidebar.component.ts — Persistent navigation sidebar
 * Demonstrates: RouterLinkActive, computed signals, content projection
 */
import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  template: `
    <aside class="sidebar">
      <!-- Brand logo -->
      <div class="brand">
        <span class="brand-icon">🍳</span>
        <span class="brand-name">PantryChef</span>
      </div>

      <!-- Navigation links — routerLinkActive adds 'active' class automatically -->
      <nav class="nav-links">
        @for (link of navLinks; track link.path) {
          <a
            [routerLink]="link.path"
            routerLinkActive="active"
            class="nav-link"
            [attr.aria-label]="link.label"
          >
            <span class="nav-icon">{{ link.icon }}</span>
            <span class="nav-label">{{ link.label }}</span>
          </a>
        }
      </nav>

      <!-- User section at bottom -->
      <div class="user-section">
        @if (auth.currentUser(); as user) {
          <div class="user-info">
            <div class="user-avatar">{{ auth.userInitials() }}</div>
            <div>
              <div class="user-name">{{ user.name }}</div>
              <div class="user-email">{{ user.email }}</div>
            </div>
          </div>
          <button class="pc-btn pc-btn-ghost" style="width: 100%; justify-content: center; margin-top: 0.75rem; font-size: 0.8rem;" (click)="auth.logout()">
            Sign out
          </button>
        }
      </div>
    </aside>
  `,
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent {
  protected auth = inject(AuthService);

  protected navLinks = [
    { path: '/pantry',  label: 'My Pantry',   icon: '🧺' },
    { path: '/recipes', label: 'AI Recipes',   icon: '🤖' },
    { path: '/planner', label: 'Meal Planner', icon: '📅' },
    { path: '/grocery', label: 'Grocery List', icon: '🛒' },
    { path: '/profile', label: 'Profile',      icon: '👤' },
  ];
}
