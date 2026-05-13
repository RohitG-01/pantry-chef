/**
 * toast.component.ts — Toast notification overlay
 * Demonstrates: signal consumption in template, Angular animations, @for tracking
 */
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate } from '@angular/animations';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  animations: [
    trigger('toastAnim', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(12px) scale(0.96)' }),
        animate('200ms ease', style({ opacity: 1, transform: 'translateY(0) scale(1)' })),
      ]),
      transition(':leave', [
        animate('150ms ease', style({ opacity: 0, transform: 'translateY(8px) scale(0.96)' })),
      ]),
    ]),
  ],
  template: `
    <div class="toast-container" aria-live="polite" aria-label="Notifications">
      @for (toast of toastSvc.toasts(); track toast.id) {
        <div class="toast" [class]="'toast-' + toast.type" @toastAnim>
          <span class="toast-icon">
            @switch (toast.type) {
              @case ('success') { ✅ }
              @case ('error')   { ❌ }
              @case ('warning') { ⚠️ }
              @default          { ℹ️ }
            }
          </span>
          <span class="toast-message">{{ toast.message }}</span>
          <button class="toast-dismiss" (click)="toastSvc.dismiss(toast.id)" aria-label="Dismiss">✕</button>
        </div>
      }
    </div>
  `,
  styles: [`
    .toast-container {
      position: fixed; bottom: 1.5rem; right: 1.5rem; z-index: 9999;
      display: flex; flex-direction: column; gap: 0.5rem; max-width: 360px;
    }
    .toast {
      display: flex; align-items: center; gap: 0.75rem;
      padding: 0.875rem 1rem; border-radius: var(--pc-radius-md);
      background: var(--pc-surface); box-shadow: var(--pc-shadow-lg);
      border: 1px solid var(--pc-border); font-size: 0.875rem;
    }
    .toast-success { border-left: 4px solid var(--pc-success); }
    .toast-error   { border-left: 4px solid var(--pc-danger);  }
    .toast-warning { border-left: 4px solid var(--pc-warning); }
    .toast-info    { border-left: 4px solid var(--pc-info);    }
    .toast-message { flex: 1; color: var(--pc-text-primary); }
    .toast-dismiss {
      background: none; border: none; cursor: pointer; font-size: 0.75rem;
      color: var(--pc-text-muted); padding: 0.2rem; line-height: 1;
      &:hover { color: var(--pc-text-primary); }
    }
  `],
})
export class ToastComponent {
  protected toastSvc = inject(ToastService);
}
