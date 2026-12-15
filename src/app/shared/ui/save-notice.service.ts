import { Injectable, OnDestroy, signal } from '@angular/core';

// Some legacy messages decoded UTF-8 as Windows-1252 or Latin-1.
function noticeText(message: string): string {
  return message.replace(/\u00c3\u00a2\u00e2\u201a\u00ac\u00e2\u201e\u00a2|\u00e2\u20ac\u2122|\u00e2\u0080\u0099/g, '’');
}

/** Save feedback lives outside routed editors so navigation cannot erase it. */
@Injectable({ providedIn: 'root' })
export class SaveNoticeService implements OnDestroy {
  readonly notice = signal<{ type: 'info' | 'success' | 'error'; message: string } | null>(null);
  private timer?: ReturnType<typeof setTimeout>;

  begin(message: string): void {
    this.dismiss();
    this.notice.set({ type: 'info', message: noticeText(message) });
  }

  show(type: 'info' | 'success' | 'error', message: string): void {
    if (type === 'info' || !message.trim()) return;
    this.dismiss();
    this.notice.set({ type, message: noticeText(message) });
    this.timer = setTimeout(() => this.dismiss(), 10000);
  }

  dismiss(): void {
    clearTimeout(this.timer);
    this.timer = undefined;
    this.notice.set(null);
  }

  ngOnDestroy(): void { this.dismiss(); }
}
