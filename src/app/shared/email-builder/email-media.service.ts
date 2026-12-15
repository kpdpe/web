import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiClientService } from '../../core/api/api-client.service';
import { safeEmailUrl } from './email-document';

export interface EmailMediaItem { id: string; name: string; url: string; thumbnail_url: string; width: number; height: number; version: number; }
export interface EmailMediaAdapter {
  list(cursor: string): Observable<EmailMediaPage>;
  upload(name: string, contentType: string, image: string): Observable<EmailMediaItem>;
  archive(item: EmailMediaItem): Observable<{ archived: boolean }>;
}
export interface EmailMediaPage { items: EmailMediaItem[]; cursor?: string | null; }
export function validEmailMedia(item: EmailMediaItem): boolean {
  return !!item && /^email-media-[a-f0-9]{64}$/.test(item.id) && !!safeEmailUrl(item.url) && !!safeEmailUrl(item.thumbnail_url)
    && Number.isInteger(item.version) && item.version > 0 && Number.isInteger(item.width) && item.width > 0 && item.width <= 1600
    && Number.isInteger(item.height) && item.height > 0 && item.height <= 1600 && typeof item.name === 'string' && item.name.length <= 120;
}
export function validateMediaFile(file: File): string | null {
  if (!['image/png', 'image/jpeg'].includes(file.type) || !/\.(png|jpe?g)$/i.test(file.name)) return 'Choose a PNG or JPEG image.';
  return file.size > 0 && file.size <= 3 * 1024 * 1024 ? null : 'Choose an image no larger than 3 MiB.';
}
@Injectable({ providedIn: 'root' })
export class EmailMediaService {
  private readonly api = inject(ApiClientService);
  private path(organization: string): string {
    if (!/^[a-zA-Z0-9_-]{1,128}$/.test(organization)) throw new Error('An organization is required.');
    return '/organization/' + encodeURIComponent(organization) + '/crm/email-media';
  }
  list(organization: string, cursor = ''): Observable<EmailMediaPage> {
    return this.api.get<EmailMediaPage>(this.path(organization) + (cursor ? '?cursor=' + encodeURIComponent(cursor) : ''));
  }
  upload(organization: string, name: string, contentType: string, image: string): Observable<EmailMediaItem> {
    return this.api.post<EmailMediaItem, object>(this.path(organization), { name, content_type: contentType, image });
  }
  archive(organization: string, item: EmailMediaItem): Observable<{ archived: boolean }> {
    if (!validEmailMedia(item)) throw new Error('Invalid media selection.');
    return this.api.post<{ archived: boolean }, object>(this.path(organization) + '/' + encodeURIComponent(item.id) + '/archive', { version: item.version });
  }
}
