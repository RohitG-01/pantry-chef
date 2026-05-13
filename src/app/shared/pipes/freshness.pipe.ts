/**
 * freshness.pipe.ts — Custom pipe: converts expiry date to freshness label
 * Demonstrates: Angular Pipe, PipeTransform, standalone pipe declaration
 */
import { Pipe, PipeTransform } from '@angular/core';

export type FreshnessLevel = 'fresh' | 'use-soon' | 'expiring' | 'expired' | 'unknown';

@Pipe({
  name: 'freshness',
  standalone: true,  // No NgModule needed
  pure: true,        // Pure pipe: only re-computes when input reference changes
})
export class FreshnessPipe implements PipeTransform {
  /** Returns a descriptive freshness status based on days until expiry */
  transform(expiryDate: Date | undefined | null): { label: string; level: FreshnessLevel } {
    if (!expiryDate) return { label: 'No expiry', level: 'unknown' };

    const now  = new Date();
    const diff = Math.ceil((new Date(expiryDate).getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

    if (diff < 0)  return { label: 'Expired',         level: 'expired'   };
    if (diff === 0) return { label: 'Expires today',   level: 'expiring'  };
    if (diff <= 2)  return { label: `${diff}d left`,   level: 'expiring'  };
    if (diff <= 5)  return { label: `${diff}d left`,   level: 'use-soon'  };
    return             { label: 'Fresh',               level: 'fresh'     };
  }
}
