/**
 * app.component.ts
 * ─────────────────────────────────────────────────────────────
 * Root shell component. Renders the persistent layout:
 *  - Sidebar navigation
 *  - <router-outlet> where lazy-loaded pages mount
 *  - Toast notification container
 *
 * Uses Angular 19 signal-based inputs and inject() DI pattern.
 * ─────────────────────────────────────────────────────────────
 */
import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from './shared/components/sidebar/sidebar.component';
import { ToastComponent } from './shared/components/toast/toast.component';
import { AuthService } from './core/services/auth.service';
import { LoadingService } from './core/services/loading.service';

@Component({
  selector: 'app-root',
  standalone: true, // Angular 19 standalone: no NgModule needed
  imports: [
    RouterOutlet,
    CommonModule,
    SidebarComponent,
    ToastComponent,
  ],
  template: `
    <!-- Global loading bar (driven by LoadingService signal) -->
    @if (loading.isLoading()) {
      <div class="pc-loading-bar" aria-label="Loading..."></div>
    }

    <!-- App shell: sidebar + main content area -->
    <div class="pc-page-layout">
      <!-- Sidebar: always visible, contains nav links -->
      <app-sidebar />

      <!-- Main scrollable content — router outlet swaps pages here -->
      <main class="pc-main-content">
        <router-outlet />
      </main>
    </div>

    <!-- Toast notification overlay (top-level so it appears above everything) -->
    <app-toast />
  `,
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit {
  // inject() is the modern Angular 19 DI pattern (no constructor injection needed)
  protected loading = inject(LoadingService);
  private auth = inject(AuthService);

  ngOnInit(): void {
    // Restore auth session from localStorage on app startup
    this.auth.restoreSession();
  }
}
