import { Injectable } from '@angular/core';
import { EMPTY, Observable, catchError, defer } from 'rxjs';
import { safeDownloadUrl } from './download-response';

/** Saves returned asset URLs without passing them through API auth interceptors. */
@Injectable({ providedIn: 'root' })
export class AssetDownloadService {
  openFallback(value: string): void {
    const url = new URL(value);
    if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password) {
      throw new Error('The server returned an invalid download link.');
    }
    const anchor = document.createElement('a');
    anchor.href = url.href;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.referrerPolicy = 'no-referrer';
    document.body.appendChild(anchor);
    try {
      anchor.click();
    } finally {
      anchor.remove();
    }
  }

  fetchBlob(value: string): Observable<Blob> {
    return new Observable<Blob>((subscriber) => {
      let url: URL;
      try {
        url = new URL(value);
        if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password) {
          throw new Error('Invalid download link.');
        }
      } catch {
        subscriber.error(new Error('The server returned an invalid download link.'));
        return;
      }

      const controller = new AbortController();
      // Omit cookies even for same-origin assets. Reject redirects so signed URLs
      // cannot forward their query credentials to another destination.
      fetch(url.href, {
        signal: controller.signal,
        // Images previously displayed by <img> can have cached responses without CORS headers.
        cache: 'no-store',
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
        redirect: 'error',
      })
        .then(async (response) => {
          if (!response.ok) throw new Error('Unable to download this asset. Please retry.');
          const blob = await response.blob();
          if (!blob.size) throw new Error('The server returned an empty file. Please retry.');
          subscriber.next(blob);
          subscriber.complete();
        })
        .catch(() => {
          if (!subscriber.closed) {
            subscriber.error(new Error('Unable to download this asset. Please retry.'));
          }
        });
      return () => controller.abort();
    });
  }

  saveHtml(content: string, downloadType: string): void {
    if (!content.trim()) throw new Error('The server returned an empty code snippet.');
    this.saveFile(
      new Blob([content], { type: 'text/html;charset=utf-8' }),
      `${downloadType.replace(/[^a-z0-9_-]/gi, '-')}.html`,
    );
  }

  save(blob: Blob, kind: 'poster' | 'qrcode'): void {
    const extensions: Record<string, string> = {
      'application/pdf': 'pdf',
      'image/png': 'png',
      'image/jpeg': 'jpg',
      'image/svg+xml': 'svg',
      'image/webp': 'webp',
      'image/gif': 'gif',
    };
    const extension =
      extensions[blob.type.split(';')[0].toLowerCase()] || (kind === 'poster' ? 'pdf' : 'png');
    this.saveFile(blob, (kind === 'poster' ? 'poster' : 'QrCode') + '.' + extension);
  }

  saveJson(value: unknown, filename: string): void {
    this.saveFile(new Blob([JSON.stringify(value, null, 2)], { type: 'application/json' }), filename);
  }

  private saveFile(blob: Blob, filename: string): void {
    const objectUrl = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = objectUrl;
    anchor.download = filename;
    anchor.hidden = true;
    document.body.appendChild(anchor);
    try {
      anchor.click();
    } finally {
      anchor.remove();
      // Allow the browser to begin consuming the blob before releasing it.
      setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
    }
  }
}

/** Shared transfer recovery; callers retain their account and selection guards. */
export function fetchAssetWithFallback(
  downloads: AssetDownloadService,
  value: string,
  options: {
    onFallback: (url: string) => void;
    isCurrent?: () => boolean;
  },
): Observable<Blob> {
  return defer(() => {
    const url = safeDownloadUrl(value);
    if (!url) throw new Error('The server returned an invalid download link.');
    return downloads.fetchBlob(url).pipe(
      catchError(() => {
        if (options.isCurrent && !options.isCurrent()) return EMPTY;
        options.onFallback(url);
        downloads.openFallback(url);
        return EMPTY;
      }),
    );
  });
}
