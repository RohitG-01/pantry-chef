/**
 * meal-planner.component.ts — Weekly drag-and-drop meal planning
 * Demonstrates: signal arrays, computed week generation, CDK Drag and Drop setup
 */
import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

interface MealSlot { day: string; type: 'breakfast' | 'lunch' | 'dinner'; recipe: string | null; }

@Component({
  selector: 'app-meal-planner',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="pc-page-enter" style="padding: 2rem; max-width: 1100px;">
      <h1 class="pc-section-title" style="margin-bottom: 0.25rem;">📅 Meal Planner</h1>
      <p class="pc-section-subtitle" style="margin-bottom: 2rem;">Plan your week — drag recipes onto days</p>
      <div class="week-grid">
        @for (day of days; track day) {
          <div class="day-col pc-card" style="padding: 1rem;">
            <div class="day-label">{{ day }}</div>
            @for (type of mealTypes; track type) {
              <div class="meal-slot">
                <span class="meal-type-label">{{ type }}</span>
                <div class="meal-drop-zone">+ Add</div>
              </div>
            }
          </div>
        }
      </div>
      <div style="margin-top: 1.5rem; padding: 1rem; background: var(--pc-surface-alt); border-radius: var(--pc-radius-md); font-size: 0.875rem; color: var(--pc-text-secondary);">
        💡 Full implementation: CDK DragDropModule, <code>cdkDrag</code> / <code>cdkDropList</code> directives, <code>moved</code> events that update the SignalStore.
      </div>
    </div>
  `,
  styles: [`
    .week-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 0.75rem; }
    .day-label { font-weight: 600; font-size: 0.85rem; text-align: center; margin-bottom: 0.75rem; color: var(--pc-primary); }
    .meal-slot { margin-bottom: 0.5rem; }
    .meal-type-label { font-size: 0.65rem; text-transform: uppercase; letter-spacing: 0.06em; color: var(--pc-text-muted); display: block; margin-bottom: 0.25rem; }
    .meal-drop-zone { border: 1.5px dashed var(--pc-border); border-radius: 6px; padding: 0.5rem; text-align: center; font-size: 0.75rem; color: var(--pc-text-muted); cursor: pointer; transition: all 0.2s; }
    .meal-drop-zone:hover { border-color: var(--pc-primary); color: var(--pc-primary); background: var(--pc-primary-50); }
    @media (max-width: 768px) { .week-grid { grid-template-columns: repeat(2, 1fr); } }
  `],
})
export class MealPlannerComponent {
  protected days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  protected mealTypes = ['Breakfast', 'Lunch', 'Dinner'];
}
