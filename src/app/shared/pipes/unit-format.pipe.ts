/**
 * unit-format.pipe.ts — Custom pipe: formats quantity + unit nicely
 * Demonstrates: Pipe with multiple parameters
 */
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'unitFormat', standalone: true, pure: true })
export class UnitFormatPipe implements PipeTransform {
  /** E.g. transform(2, 'cup') → '2 cups' | transform(1, 'egg') → '1 egg' */
  transform(quantity: number, unit: string): string {
    if (!unit) return `${quantity}`;
    const plural = quantity !== 1 && !unit.endsWith('s') && !unit.endsWith('ml') && !unit.endsWith('g');
    return `${quantity} ${unit}${plural ? 's' : ''}`;
  }
}
