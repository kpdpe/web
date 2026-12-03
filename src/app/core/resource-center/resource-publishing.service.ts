import { inject, Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { ApiClientService } from '../api/api-client.service';
import { externalArticleUrl } from './resource-center.service';
import { appEnvironment } from '../config/app-environment';

export interface EditableResource {
  content_id: string;
  title: string;
  slug: string;
  type: string;
  article_type: string;
  category: string;
  visibility: 'website' | 'marketing_email';
  summary: string;
  body: string;
  external_url: string;
  author: string;
  hero_image_url: string;
  featured_image_url: string;
  html_document_id: string;
  html_url: string;
  pdf_document_id: string;
  pdf_url: string;
  video_url: string;
  video_document_id: string;
  video_filename: string;
  video_size_bytes: number;
  status: string;
  featured: boolean;
  tags: string[];
  [key: string]: unknown;
}

export interface ResourcePromotionResult {
  content_id: string;
  status: string;
  reused: boolean;
  source_content_id: string;
  source_revision: string;
}

export interface UploadedResourceAsset {
  document_id: string;
  url: string;
  filename: string;
  content_type: string;
  size_bytes: number;
}

export function blankResource(): EditableResource {
  return { content_id: '', title: '', slug: '', type: 'newsletter', article_type: '', category: 'general', visibility: 'website',
    summary: '', body: '', external_url: '', author: 'GiveAnywhere Team', hero_image_url: '', featured_image_url: '',
    html_document_id: '', html_url: '', pdf_document_id: '', pdf_url: '', video_url: '', video_document_id: '', video_filename: '', video_size_bytes: 0, status: 'draft', featured: false, tags: [] };
}

export function canPromoteResources(apiBaseUrl: string): boolean {
  return /\/dev\/?$/.test(apiBaseUrl);
}

@Injectable({ providedIn: 'root' })
export class ResourcePublishingService {
  private readonly api = inject(ApiClientService);
  private readonly root = appEnvironment.apiEndpoints.resourceCenterContent;
  private readonly articles = appEnvironment.apiEndpoints.resourceCenterArticles;

  list(): Promise<EditableResource[]> { return firstValueFrom(this.api.get<EditableResource[]>(`${this.root}/manage`)); }
  async get(id: string): Promise<EditableResource> {
    const item = await firstValueFrom(this.api.get<EditableResource>(`${this.root}/manage/${encodeURIComponent(id)}`));
    const normalized = { ...blankResource(), ...item };
    // Legacy DynamoDB records use a single space for empty string attributes.
    for (const key of Object.keys(blankResource())) {
      if (typeof normalized[key] === 'string') normalized[key] = (normalized[key] as string).trim();
    }
    normalized.visibility = normalized.visibility || 'website';
    normalized.tags = Array.isArray(item.tags) ? item.tags : [];
    return normalized;
  }
  async save(content: EditableResource): Promise<string> {
    if (content.visibility !== 'website' && content.visibility !== 'marketing_email') {
      throw new Error('Choose Website or Marketing Email visibility.');
    }
    if (content.type === 'external') {
      const url = externalArticleUrl(content.external_url);
      if (!url) throw new Error('Enter a valid HTTP or HTTPS article URL without credentials (up to 2048 characters).');
      content = { ...content, external_url: url, article_type: '' };
    } else {
      content = { ...content, external_url: '' };
    }
    const result = content.content_id
      ? await firstValueFrom(this.api.put<{ content_id: string }, object>(`${this.articles}/${encodeURIComponent(content.content_id)}`, { content }))
      : await firstValueFrom(this.api.post<{ content_id: string }, object>(this.articles, { content }));
    return result.content_id;
  }
  async setPublished(id: string, published: boolean): Promise<void> {
    await firstValueFrom(this.api.post(`${this.articles}/${encodeURIComponent(id)}/${published ? 'publish' : 'unpublish'}`, {}));
  }
  readonly canPromote = canPromoteResources(appEnvironment.apiBaseUrl);
  async promote(id: string): Promise<ResourcePromotionResult> {
    if (!this.canPromote) throw new Error('Promotion is only available in development.');
    return firstValueFrom(this.api.post<ResourcePromotionResult, object>(`${this.articles}/${encodeURIComponent(id)}/promote`, {}));
  }
  async archive(id: string): Promise<void> {
    await firstValueFrom(this.api.post(`${this.articles}/${encodeURIComponent(id)}/archive`, {}));
  }

  async delete(id: string): Promise<void> {
    await firstValueFrom(this.api.delete(`${this.articles}/${encodeURIComponent(id)}`));
  }

  async upload(file: File, format = 'article'): Promise<UploadedResourceAsset> {
    if (file.size === 0 || file.size > 3 * 1024 * 1024) throw new Error('Each image or PDF must contain 1 byte to 3 MiB.');
    const base64 = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result).split(',')[1]);
      reader.onerror = () => reject(new Error('The file could not be read.'));
      reader.readAsDataURL(file);
    });
    return firstValueFrom(this.api.post<UploadedResourceAsset, object>(`${this.root}/assets`, { asset: { filename: file.name, format, base64 } }));
  }

  async uploadVideo(file: File, progress: (percent: number) => void, signal: AbortSignal, format = 'article'): Promise<UploadedResourceAsset> {
    if (!/\.mp4$/i.test(file.name) || file.size < 12 || file.size > 1024 ** 3) throw new Error('Choose an MP4 video up to 1 GiB.');
    const header = new Uint8Array(await file.slice(0, 12).arrayBuffer());
    if (String.fromCharCode(...header.slice(4, 8)) !== 'ftyp') throw new Error('This file is not an MP4 video.');
    if (signal.aborted) throw new Error('Video upload cancelled.');
    const session = await firstValueFrom(this.api.post<{ document_id: string; part_size: number; part_urls: string[] }, object>(`${this.root}/videos/start`, { video: { filename: file.name, format, size_bytes: file.size } }));
    try {
      for (let index = 0; index < session.part_urls.length; index++) {
        const start = index * session.part_size;
        const part = file.slice(start, Math.min(start + session.part_size, file.size));
        for (let attempt = 0; ; attempt++) {
          if (signal.aborted) throw new Error('Video upload cancelled.');
          try {
            // Use XHR directly: never send application auth headers/cookies to S3.
            await new Promise<void>((resolve, reject) => {
              const xhr = new XMLHttpRequest();
              const cancel = () => xhr.abort();
              const finish = (error?: string) => { signal.removeEventListener('abort', cancel); error ? reject(new Error(error)) : resolve(); };
              xhr.open('PUT', session.part_urls[index]); xhr.timeout = 10 * 60 * 1000;
              xhr.upload.onprogress = event => progress(Math.min(99, Math.round((start + event.loaded) / file.size * 100)));
              xhr.onload = () => finish(xhr.status >= 200 && xhr.status < 300 ? undefined : 'Video upload failed. Please retry.');
              xhr.onerror = () => finish('Video upload failed. Check your connection and retry.');
              xhr.ontimeout = () => finish('Video upload timed out. Please retry.');
              xhr.onabort = () => finish('Video upload cancelled.');
              signal.addEventListener('abort', cancel, { once: true });
              if (signal.aborted) { finish('Video upload cancelled.'); return; }
              xhr.send(part);
            });
            break;
          } catch (error) { if (signal.aborted || attempt >= 2) throw error; }
        }
      }
      if (signal.aborted) throw new Error('Video upload cancelled.');
      const asset = await firstValueFrom(this.api.post<UploadedResourceAsset, object>(`${this.root}/videos/complete`, { video: { document_id: session.document_id } }));
      progress(100); return { ...asset, filename: file.name };
    } catch (error) {
      try { await firstValueFrom(this.api.post(`${this.root}/videos/cancel`, { video: { document_id: session.document_id } })); } catch { /* Lifecycle cleanup handles abandoned uploads. */ }
      throw error;
    }
  }

  async uploadNewsletter(file: File, progress: (message: string) => void, format = 'newsletter'): Promise<UploadedResourceAsset> {
    if (file.size > 20 * 1024 * 1024) throw new Error('HTML imports must be at most 20 MiB including embedded images.');
    // Resource assets are immutable: give each import its own storage name.
    // Keep the original filename in the uploader and the marketer's design title.
    const importId = crypto.randomUUID();
    const extension = file.name.match(/\.[^.]+$/)?.[0] || '.html';
    const stem = file.name.replace(/\.[^.]+$/, '').slice(0, 100);
    const storageName = `${stem}-${importId}${extension}`;
    const html = await file.text();
    const sources = [...new Set(html.match(/data:image\/[a-zA-Z0-9.+-]+;base64,[A-Za-z0-9+/=]+/g) ?? [])];
    // Decode and validate all images before the first upload, so oversized files fail before writing assets.
    const images = sources.map((source, index) => {
      const match = /^data:image\/(png|jpeg|jpg|gif|webp);base64,(.+)$/i.exec(source);
      if (!match) throw new Error('Embedded images must be PNG, JPEG, GIF, or WebP.');
      const bytes = Uint8Array.from(atob(match[2]), (character) => character.charCodeAt(0));
      if (bytes.length === 0 || bytes.length > 3 * 1024 * 1024) throw new Error(`Embedded image ${index + 1} exceeds the 3 MiB limit.`);
      return new File([bytes], `${stem}-${importId}-image-${index + 1}.${match[1].toLowerCase()}`, { type: `image/${match[1]}` });
    });
    let rewritten = html;
    for (let i = 0; i < sources.length; i++) {
      progress(`Uploading image ${i + 1} of ${sources.length}…`);
      const asset = await this.upload(images[i], format);
      rewritten = rewritten.replaceAll(sources[i], asset.url);
    }
    if (/data:image\//i.test(rewritten)) throw new Error('Some embedded image formats could not be imported. Use hosted image URLs.');
    progress('Uploading newsletter HTML…');
    return this.upload(new File([rewritten], storageName, { type: 'text/html' }), format);
  }
}
