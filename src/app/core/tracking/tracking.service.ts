import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class TrackingService {
  trackPageView(_path: string): void {
    // Analytics provider integration belongs here once the production contract is confirmed.
  }
}
