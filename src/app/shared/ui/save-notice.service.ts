import { Injectable, OnDestroy, signal } from '@angular/core';

/** Save feedback lives outside routed editors so navigation cannot erase it. */
@Injectable({ providedIn: 'root' })
export class SaveNoticeService implements OnDestroy {
  readonly notice = signal<{ type: 'info' | 'success' | 'error'; message: string } | null>(null);
  private timer?: ReturnType<typeof setTimeout>;

  begin(message: string): void {
    this.dismiss();
    this.notice.set({ type: 'info', message });
  }

  show(type: 'info' | 'success' | 'error', message: string): void {
    if (type === 'info' || !message.trim()) return;
    this.dismiss();
    this.notice.set({ type, message });
    this.timer = setTimeout(() => this.dismiss(), 10000);
  }

  dismiss(): void {
    clearTimeout(this.timer);
    this.timer = undefined;
    this.notice.set(null);
  }

  ngOnDestroy(): void { this.dismiss(); }
}
