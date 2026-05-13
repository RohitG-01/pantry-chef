/**
 * auth.component.ts — Login page (public, no guard)
 * Demonstrates: Template-driven-style async login, signal loading state
 */
import { Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div style="min-height: 100dvh; display: flex; align-items: center; justify-content: center; background: var(--pc-bg); padding: 2rem;">
      <div style="width: 100%; max-width: 400px;">
        <div style="text-align: center; margin-bottom: 2rem;">
          <div style="font-size: 3rem; margin-bottom: 0.5rem;">🍳</div>
          <h1 style="font-family: var(--pc-font-display); font-size: 2rem; color: var(--pc-text-primary);">PantryChef</h1>
          <p style="color: var(--pc-text-secondary);">Cook smarter with what you have</p>
        </div>
        <div class="pc-card">
          <form [formGroup]="loginForm" (ngSubmit)="login()">
            <div style="margin-bottom: 1rem;">
              <label class="pc-label">Email</label>
              <input class="pc-input" type="email" formControlName="email" placeholder="you@example.com" />
            </div>
            <div style="margin-bottom: 1.5rem;">
              <label class="pc-label">Password</label>
              <input class="pc-input" type="password" formControlName="password" placeholder="••••••••" />
            </div>
            <button type="submit" class="pc-btn pc-btn-primary pc-btn-lg" style="width: 100%; justify-content: center;" [disabled]="isLoading()">
              @if (isLoading()) { Signing in... } @else { Sign In }
            </button>
          </form>
          <p style="text-align: center; margin-top: 1rem; font-size: 0.8rem; color: var(--pc-text-muted);">Demo: any email/password works</p>
        </div>
      </div>
    </div>
  `,
})
export class AuthComponent {
  private auth = inject(AuthService);
  private fb   = inject(FormBuilder);
  protected isLoading = signal(false);

  protected loginForm = this.fb.group({
    email:    ['demo@pantrychef.app', [Validators.required, Validators.email]],
    password: ['password',            [Validators.required]],
  });

  async login(): Promise<void> {
    if (this.loginForm.invalid) return;
    this.isLoading.set(true);
    await this.auth.login(this.loginForm.value.email!, this.loginForm.value.password!);
    this.isLoading.set(false);
  }
}
