/**
 * auto-focus.directive.ts — Focuses an element when it mounts
 * Demonstrates: Directive lifecycle hooks, ElementRef, AfterViewInit
 * Usage: <input pcAutoFocus />
 */
import { Directive, ElementRef, AfterViewInit, inject } from '@angular/core';

@Directive({ selector: '[pcAutoFocus]', standalone: true })
export class AutoFocusDirective implements AfterViewInit {
  private el = inject(ElementRef<HTMLElement>);

  ngAfterViewInit(): void {
    // Wait one tick to ensure the element is rendered before focusing
    setTimeout(() => this.el.nativeElement.focus(), 0);
  }
}
