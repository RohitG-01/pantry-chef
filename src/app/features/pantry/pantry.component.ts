/**
 * pantry.component.ts — My Pantry feature page
 * ─────────────────────────────────────────────────────────────
 * Demonstrates:
 *  - SignalStore consumption
 *  - @for / @if control flow (Angular 17+ syntax)
 *  - Custom directives (pcHighlight)
 *  - Custom pipes (freshness, unitFormat)
 *  - ReactiveFormsModule (ingredient add form)
 *  - Router navigation
 *  - Content projection via shared card component
 * ─────────────────────────────────────────────────────────────
 */
import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { PantryStore, IngredientCategory } from '../../store/pantry.store';
import { FreshnessPipe } from '../../shared/pipes/freshness.pipe';
import { UnitFormatPipe } from '../../shared/pipes/unit-format.pipe';
import { HighlightDirective } from '../../shared/directives/highlight.directive';
import { AutoFocusDirective } from '../../shared/directives/auto-focus.directive';
import { ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'app-pantry',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FreshnessPipe,
    UnitFormatPipe,
    HighlightDirective,
    AutoFocusDirective,
  ],
  templateUrl: './pantry.component.html',
  styleUrl: './pantry.component.scss',
})
export class PantryComponent implements OnInit {
  // Inject store and services using the modern inject() API
  protected store  = inject(PantryStore);
  private toast    = inject(ToastService);
  private router   = inject(Router);
  private fb       = inject(FormBuilder);

  // Local UI state as signals
  protected showAddForm     = signal(false);
  protected selectedId      = signal<string | null>(null);

  // The ingredient categories for filter chips
  protected categories: Array<{ value: IngredientCategory | 'all'; label: string; icon: string }> = [
    { value: 'all',       label: 'All',      icon: '🍽️' },
    { value: 'produce',   label: 'Produce',  icon: '🥦' },
    { value: 'protein',   label: 'Protein',  icon: '🥩' },
    { value: 'dairy',     label: 'Dairy',    icon: '🥛' },
    { value: 'pantry',    label: 'Pantry',   icon: '🧂' },
    { value: 'frozen',    label: 'Frozen',   icon: '❄️' },
  ];

  // Reactive form for adding a new ingredient
  protected addForm = this.fb.group({
    name:       ['', [Validators.required, Validators.minLength(2)]],
    quantity:   [1,  [Validators.required, Validators.min(0.1)]],
    unit:       ['pcs', Validators.required],
    category:   ['produce' as IngredientCategory, Validators.required],
    expiryDate: [''],
  });

  ngOnInit(): void {
    // Seed mock data on first load (replace with HTTP call in production)
    if (this.store.ingredients().length === 0) {
      this.loadMockData();
    }
  }

  /** Handle ingredient add form submission */
  protected onAddIngredient(): void {
    if (this.addForm.invalid) return;
    const v = this.addForm.value;
    this.store.addIngredient({
      name:       v.name!,
      quantity:   v.quantity!,
      unit:       v.unit!,
      category:   v.category!,
      expiryDate: v.expiryDate ? new Date(v.expiryDate) : undefined,
    });
    this.toast.success(`${v.name} added to your pantry!`);
    this.addForm.reset({ quantity: 1, unit: 'pcs', category: 'produce' });
    this.showAddForm.set(false);
  }

  /** Remove an ingredient by ID */
  protected onRemove(id: string, name: string): void {
    this.store.removeIngredient(id);
    this.toast.warning(`${name} removed from pantry.`);
  }

  /** Navigate to AI recipe generator with current pantry as context */
  protected goToRecipes(): void {
    this.router.navigate(['/recipes']);
  }

  private loadMockData(): void {
    const tomorrow = new Date(); tomorrow.setDate(tomorrow.getDate() + 1);
    const nextWeek  = new Date(); nextWeek.setDate(nextWeek.getDate() + 7);
    this.store.loadIngredients([
      { id: '1', name: 'Eggs',     quantity: 12, unit: 'pcs',  category: 'dairy',   expiryDate: nextWeek,  addedAt: new Date() },
      { id: '2', name: 'Spinach',  quantity: 200, unit: 'g',   category: 'produce', expiryDate: tomorrow,  addedAt: new Date() },
      { id: '3', name: 'Salmon',   quantity: 400, unit: 'g',   category: 'protein', expiryDate: nextWeek,  addedAt: new Date() },
      { id: '4', name: 'Garlic',   quantity: 1,  unit: 'head', category: 'produce', expiryDate: nextWeek,  addedAt: new Date() },
      { id: '5', name: 'Olive Oil', quantity: 500, unit: 'ml', category: 'pantry',  addedAt: new Date() },
      { id: '6', name: 'Pasta',    quantity: 400, unit: 'g',   category: 'pantry',  addedAt: new Date() },
    ]);
  }
}
