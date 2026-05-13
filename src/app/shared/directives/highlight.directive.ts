/**
 * highlight.directive.ts — Custom attribute directive
 * Demonstrates: Directive, HostListener, HostBinding, input signals
 * Usage: <div pcHighlight highlightColor="#fff3e8">...</div>
 */
import { Directive, HostBinding, HostListener, input } from '@angular/core';

@Directive({
  selector: '[pcHighlight]',
  standalone: true,
})
export class HighlightDirective {
  // Signal-based input (Angular 17+) — replaces @Input() decorator
  highlightColor = input<string>('#fff3e8');
  defaultColor   = input<string>('transparent');

  // HostBinding: binds to the host element's style.backgroundColor
  @HostBinding('style.backgroundColor') bgColor = this.defaultColor();
  @HostBinding('style.transition') transition = 'background-color 0.2s ease';

  // HostListener: listens to DOM events on the host element
  @HostListener('mouseenter') onEnter() { this.bgColor = this.highlightColor(); }
  @HostListener('mouseleave') onLeave() { this.bgColor = this.defaultColor(); }
}
