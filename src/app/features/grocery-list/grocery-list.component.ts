/**
 * grocery-list.component.ts — Smart grocery list generated from meal plan
 * Demonstrates: signal with object state, toggle pattern, computed filtering
 */
import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

interface GroceryItem { id: string; name: string; qty: string; category: string; checked: boolean; }

@Component({
  selector: 'app-grocery-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="pc-page-enter" style="padding: 2rem; max-width: 700px;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
        <div>
          <h1 class="pc-section-title">🛒 Grocery List</h1>
          <p class="pc-section-subtitle">{{ uncheckedCount() }} items remaining</p>
        </div>
        <button class="pc-btn pc-btn-secondary" (click)="clearChecked()">Clear done</button>
      </div>
      @for (group of groupedItems(); track group.category) {
        <div style="margin-bottom: 1.5rem;">
          <div class="category-header">{{ group.category }}</div>
          @for (item of group.items; track item.id) {
            <div class="grocery-row" [class.checked]="item.checked" (click)="toggle(item.id)">
              <span class="checkbox" [class.done]="item.checked">{{ item.checked ? '✓' : '' }}</span>
              <span class="item-name">{{ item.name }}</span>
              <span class="item-qty">{{ item.qty }}</span>
            </div>
          }
        </div>
      }
    </div>
  `,
  styles: [`
    .category-header { font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.07em; font-weight: 600; color: var(--pc-text-muted); margin-bottom: 0.5rem; }
    .grocery-row { display: flex; align-items: center; gap: 0.75rem; padding: 0.625rem 0.75rem; border-radius: 8px; cursor: pointer; transition: all 0.15s; border-bottom: 1px solid var(--pc-border); }
    .grocery-row:hover { background: var(--pc-surface-alt); }
    .grocery-row.checked { opacity: 0.5; }
    .checkbox { width: 20px; height: 20px; border: 2px solid var(--pc-border); border-radius: 4px; display: flex; align-items: center; justify-content: center; font-size: 0.7rem; flex-shrink: 0; transition: all 0.15s; }
    .checkbox.done { background: var(--pc-primary); border-color: var(--pc-primary); color: #fff; }
    .item-name { flex: 1; font-size: 0.9rem; }
    .item-qty { font-size: 0.8rem; color: var(--pc-text-muted); }
  `],
})
export class GroceryListComponent {
  private items = signal<GroceryItem[]>([
    { id: '1', name: 'Chicken breast', qty: '600g',   category: 'Protein',  checked: false },
    { id: '2', name: 'Greek yogurt',   qty: '500g',   category: 'Dairy',    checked: false },
    { id: '3', name: 'Broccoli',       qty: '1 head', category: 'Produce',  checked: true  },
    { id: '4', name: 'Lemon',          qty: '3 pcs',  category: 'Produce',  checked: false },
    { id: '5', name: 'Pasta (penne)',  qty: '400g',   category: 'Pantry',   checked: false },
    { id: '6', name: 'Olive oil',      qty: '250ml',  category: 'Pantry',   checked: true  },
  ]);

  protected uncheckedCount = computed(() => this.items().filter(i => !i.checked).length);

  // Group items by category — computed signal recalculates when items changes
  protected groupedItems = computed(() => {
    const groups: Record<string, GroceryItem[]> = {};
    for (const item of this.items()) {
      if (!groups[item.category]) groups[item.category] = [];
      groups[item.category].push(item);
    }
    return Object.entries(groups).map(([category, items]) => ({ category, items }));
  });

  protected toggle(id: string): void {
    this.items.update(list => list.map(i => i.id === id ? { ...i, checked: !i.checked } : i));
  }

  protected clearChecked(): void {
    this.items.update(list => list.filter(i => !i.checked));
  }
}
