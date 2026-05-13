/**
 * recipes.component.ts — AI Recipe Generator page
 * Demonstrates: HttpClient + Observable, async pipe, switchMap, signal loading state
 */
import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Observable, of } from 'rxjs';
import { PantryStore } from '../../store/pantry.store';
import { AiRecipeService, GeneratedRecipe } from '../../core/services/ai-recipe.service';
import { ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'app-recipes',
  standalone: true,
  imports: [CommonModule, AsyncPipe, RouterLink],
  templateUrl: './recipes.component.html',
  styleUrl: './recipes.component.scss',
})
export class RecipesComponent {
  protected pantryStore = inject(PantryStore);
  private aiService     = inject(AiRecipeService);
  private toast         = inject(ToastService);

  protected recipes  = signal<GeneratedRecipe[]>([]);
  protected isLoading = signal(false);
  protected hasGenerated = signal(false);

  /** Trigger AI recipe generation from pantry items */
  protected generateRecipes(): void {
    const items = this.pantryStore.ingredientNames();
    if (items.length === 0) {
      this.toast.warning('Add some ingredients to your pantry first!');
      return;
    }
    this.isLoading.set(true);
    this.hasGenerated.set(true);
    this.aiService.generateRecipes(items).subscribe({
      next:  (data) => { this.recipes.set(data); this.isLoading.set(false); },
      error: (err)  => { this.toast.error(err.message); this.isLoading.set(false); },
    });
  }

  protected getDifficultyClass(d: string): string {
    return { easy: 'pc-badge-success', medium: 'pc-badge-warning', hard: 'pc-badge-danger' }[d] || 'pc-badge-neutral';
  }
}
