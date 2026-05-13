/**
 * recipe-detail.component.ts
 * Demonstrates: ActivatedRoute params, signal(), child route
 */
import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-recipe-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="detail-page pc-page-enter" style="padding: 2rem; max-width: 800px;">
      <a routerLink="/recipes" class="pc-btn pc-btn-ghost" style="margin-bottom: 1.5rem;">← Back to Recipes</a>
      <div class="pc-card">
        <h1 class="pc-section-title" style="margin-bottom: 0.5rem;">Recipe #{{ recipeId() }}</h1>
        <p style="color: var(--pc-text-secondary);">Full recipe detail view — ingredients, step-by-step instructions, nutrition facts, and meal plan integration.</p>
        <div style="margin-top: 1.5rem; padding: 1rem; background: var(--pc-surface-alt); border-radius: var(--pc-radius-md); font-size: 0.875rem; color: var(--pc-text-secondary);">
          💡 This component is loaded as a child route (<code>/recipes/:id</code>) and demonstrates nested routing, route parameter extraction via ActivatedRoute, and the Resolver pattern.
        </div>
      </div>
    </div>
  `,
})
export class RecipeDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  protected recipeId = signal('');

  ngOnInit(): void {
    // Extract the :id route parameter reactively
    this.route.paramMap.subscribe(params => {
      this.recipeId.set(params.get('id') ?? '');
    });
  }
}
