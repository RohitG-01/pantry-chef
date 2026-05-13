/**
 * time-ago.pipe.ts — Custom pipe: relative timestamps ("2 hours ago")
 * Demonstrates: impure pipe (re-evaluates on every CD cycle — use sparingly)
 */
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'timeAgo', standalone: true, pure: false })
export class TimeAgoPipe implements PipeTransform {
  transform(date: Date | string): string {
    const d = new Date(date);
    const seconds = Math.floor((Date.now() - d.getTime()) / 1000);
    const intervals: [number, string][] = [
      [31536000, 'year'], [2592000, 'month'], [86400, 'day'],
      [3600, 'hour'], [60, 'minute'],
    ];
    for (const [sec, label] of intervals) {
      const count = Math.floor(seconds / sec);
      if (count >= 1) return `${count} ${label}${count > 1 ? 's' : ''} ago`;
    }
    return 'just now';
  }
}
