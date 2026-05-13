/**
 * click-outside.directive.ts — Detects clicks outside a host element
 * Demonstrates: Directive with @Output EventEmitter, document event listener
 * Usage: <div pcClickOutside (clickedOutside)="closeMenu()">...</div>
 */
import { Directive, ElementRef, EventEmitter, HostListener, inject, Output } from '@angular/core';

@Directive({ selector: '[pcClickOutside]', standalone: true })
export class ClickOutsideDirective {
  @Output() clickedOutside = new EventEmitter<void>();
  private el = inject(ElementRef);

  // Listen at document level — fires for every click
  @HostListener('document:click', ['$event.target'])
  onDocumentClick(target: HTMLElement): void {
    // Emit only when the click target is outside this element's subtree
    if (!this.el.nativeElement.contains(target)) {
      this.clickedOutside.emit();
    }
  }
}
