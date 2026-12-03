import { Component, effect, inject, input, signal } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { publicAssetUrl } from '../../core/resource-center/resource-center.service';
import { prepareResourceDocument } from './resource-document';

@Component({
  selector: 'app-resource-document',
  templateUrl: './resource-document.component.html',
  styleUrl: './resource-document.component.css',
})
export class ResourceDocumentComponent {
  readonly url = input('');
  readonly title = input('Content page');
  readonly documentHtml = signal<SafeHtml | null>(null);
  readonly loading = signal(false);
  readonly error = signal(false);
  private readonly sanitizer = inject(DomSanitizer);

  constructor() {
    effect((onCleanup) => {
      const url = publicAssetUrl(this.url());
      const controller = new AbortController();
      onCleanup(() => controller.abort());
      this.documentHtml.set(null);
      this.error.set(!url);
      this.loading.set(Boolean(url));
      if (!url) return;

      // Fetch public content without session credentials; never enable scripts in the frame.
      void fetch(url, { signal: controller.signal, credentials: 'omit', referrerPolicy: 'no-referrer' })
        .then(async (response) => {
          if (!response.ok) throw new Error('Document unavailable');
          const html = await response.text();
          if (controller.signal.aborted) return;
          const prepared = prepareResourceDocument(html, response.url || url);
          this.documentHtml.set(this.sanitizer.bypassSecurityTrustHtml(prepared));
        })
        .catch(() => {
          if (!controller.signal.aborted) this.error.set(true);
        })
        .finally(() => {
          if (!controller.signal.aborted) this.loading.set(false);
        });
    });
  }
}
