/**
 * profile.component.ts — User preferences with Reactive Forms
 * Demonstrates: FormBuilder, FormGroup, FormArray, ValueChanges Observable
 */
import { Component, inject, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormArray, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';
import { ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="pc-page-enter" style="padding: 2rem; max-width: 600px;">
      <h1 class="pc-section-title" style="margin-bottom: 1.5rem;">👤 Profile & Preferences</h1>
      <div class="pc-card">
        <form [formGroup]="profileForm" (ngSubmit)="save()">
          <div style="margin-bottom: 1rem;">
            <label class="pc-label">Display Name</label>
            <input class="pc-input" formControlName="name" />
          </div>
          <div style="margin-bottom: 1rem;">
            <label class="pc-label">Email</label>
            <input class="pc-input" type="email" formControlName="email" />
          </div>
          <div style="margin-bottom: 1.5rem;">
            <label class="pc-label" style="margin-bottom: 0.75rem;">Dietary Preferences</label>
            <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
              @for (pref of dietaryOptions; track pref) {
                <button
                  type="button"
                  class="pc-chip"
                  [class.active]="isSelected(pref)"
                  (click)="togglePref(pref)"
                >{{ pref }}</button>
              }
            </div>
          </div>
          <div style="margin-bottom: 1rem;">
            <label class="pc-label">Servings per meal (household size)</label>
            <input class="pc-input" type="number" formControlName="servings" min="1" max="20" />
          </div>
          <button type="submit" class="pc-btn pc-btn-primary">Save Preferences</button>
        </form>
      </div>
    </div>
  `,
})
export class ProfileComponent implements OnInit {
  private auth  = inject(AuthService);
  private toast = inject(ToastService);
  private fb    = inject(FormBuilder);

  protected dietaryOptions = ['Vegetarian', 'Vegan', 'Gluten-free', 'Dairy-free', 'Keto', 'Halal', 'Kosher'];
  protected selectedPrefs: string[] = [];

  protected profileForm = this.fb.group({
    name:     ['', [Validators.required]],
    email:    ['', [Validators.required, Validators.email]],
    servings: [2,  [Validators.required, Validators.min(1)]],
  });

  ngOnInit(): void {
    const user = this.auth.currentUser();
    if (user) {
      this.profileForm.patchValue({ name: user.name, email: user.email });
      this.selectedPrefs = [...user.dietaryPreferences];
    }
  }

  protected isSelected(pref: string): boolean { return this.selectedPrefs.includes(pref); }

  protected togglePref(pref: string): void {
    this.selectedPrefs = this.isSelected(pref)
      ? this.selectedPrefs.filter(p => p !== pref)
      : [...this.selectedPrefs, pref];
  }

  protected save(): void {
    if (this.profileForm.invalid) return;
    this.auth.updatePreferences({
      name: this.profileForm.value.name!,
      email: this.profileForm.value.email!,
      dietaryPreferences: this.selectedPrefs,
    });
    this.toast.success('Preferences saved!');
  }
}
