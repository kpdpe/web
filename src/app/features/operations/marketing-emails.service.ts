import { EmailDocument } from '../../shared/email-builder/email-document';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom, Observable } from 'rxjs';
import { EmailMediaAdapter, EmailMediaItem, EmailMediaPage, validEmailMedia } from '../../shared/email-builder/email-media.service';
import { ApiClientService } from '../../core/api/api-client.service';

export interface MarketingOption {
  category?: string;
  tags?: string[];
  updated_at?: string;
  token_fields?: string[];
  token_defaults?: Record<string, string>;
  id: string;
  name: string;
  resource_id?: string;
  subject?: string;
  summary?: string;
  body?: string;
  type?: string;
  visibility?: string;
  status?: string;
  html_url?: string;
  landing_url?: string;
  has_html?: boolean;
  html?: string;
}
export interface MarketingOptions {
  recipient_selection_enabled?: boolean;
  designed_email_enabled?: boolean;
  ai_enabled?: boolean;
  classic_email_enabled?: boolean;
  html_import_enabled?: boolean;
  media_enabled?: boolean;
  design_library_enabled?: boolean;
  design_content_enabled?: boolean;
  editor_html_supported?: boolean;
  editor_version?: number;
  organization_id?: string;
  signatures?: MarketingOption[];
  resources: MarketingOption[];
  templates: MarketingOption[];
  senders: MarketingOption[];
  groups: MarketingOption[];
  timezone?: string;
}
export interface MarketingSelection {
  source_resource_id?: string;
  source_revision?: string;
  editor_mode?: 'LEGACY_CONTENT' | 'DESIGNED' | 'CLASSIC' | 'HTML';
  imported_html?: string;
  design_document?: EmailDocument;
  token_values?: Record<string, string>;
  edited_html?: string;
  campaign_id?: string;
  headline?: string;
  email_type?: string;
  email_style?: string;
  button_text?: string;
  signature_id?: string;
  use_uploaded_design?: boolean;
  name?: string;
  preview_text?: string;
  introduction?: string;
  resource_ids?: string[];
  resource_id: string;
  template_id: string;
  sender_id: string;
  subject: string;
  audience: string;
  group_ids: string[];
  contact_ids?: string[];
}
export interface MarketingPreview {
  preview_id: string;
  eligible: number;
  excluded: Record<string, number>;
  recipients: { id: string; name: string; email: string }[];
  html?: string;
}
export interface MarketingStatus {
  metrics?: Record<string, number>;
  preview_id: string;
  status: string;
  counts?: Record<string, number>;
  scheduled_at?: string;
}
export interface MarketingEmail {
  source_resource_id?: string;
  editor_mode?: string;
  campaign_id?: string;
  email_id: string;
  name: string;
  subject: string;
  status: string;
  updated_at: string;
  scheduled_at: string;
  resource_ids: string[];
}
export interface MarketingEmailDetail {
  email_id: string;
  revision: string;
  selection: MarketingSelection;
  status: string;
  html: string;
  scheduled_at: string;
}

export type MarketingLibraryKind = 'template' | 'block';
export interface MarketingLibraryItem {
  id: string;
  kind: MarketingLibraryKind;
  name: string;
  description: string;
  category: string;
  visibility: 'private' | 'platform' | 'system';
  subject: string;
  document: EmailDocument;
  revision: string;
}
export interface MarketingDesignContentItem {
  id: string;
  kind: 'platform-resource' | 'platform-promotion';
  name: string;
  summary: string;
  image_url: string;
  url: string;
  cta: string;
  expires_at?: string;
}

@Injectable({ providedIn: 'root' })
export class MarketingEmailsService {
  private readonly api = inject(ApiClientService);
  private readonly base = '/operations/marketing';
  readonly media: EmailMediaAdapter = {
    list: (cursor: string): Observable<EmailMediaPage> => this.api.get<EmailMediaPage>(`${this.base}/media${cursor ? '?cursor=' + encodeURIComponent(cursor) : ''}`),
    upload: (name: string, contentType: string, image: string): Observable<EmailMediaItem> => this.api.post<EmailMediaItem, object>(`${this.base}/media`, { name, content_type: contentType, image }),
    archive: (item: EmailMediaItem): Observable<{ archived: boolean }> => {
      if (!validEmailMedia(item)) throw new Error('Invalid marketing media selection.');
      return this.api.post<{ archived: boolean }, object>(`${this.base}/media/${encodeURIComponent(item.id)}/archive`, { version: item.version });
    },
  };
  contacts(): Promise<{ items: Record<string, unknown>[] }> {
    return this.post('list', { kind: 'contacts' });
  }
  options(): Promise<MarketingOptions> {
    return firstValueFrom(this.api.get<MarketingOptions>(`${this.base}/options`));
  }
  list(cursor = ''): Promise<{ items: MarketingEmail[]; next_cursor: string | null }> {
    return this.post('list', { cursor });
  }
  saveDraft(
    selection: MarketingSelection,
    emailId = '',
    revision = '',
  ): Promise<{ email_id: string; revision: string }> {
    return this.post('draft', { selection, email_id: emailId, revision });
  }
  deleteDraft(emailId: string): Promise<{ email_id: string; status: string }> {
    return this.post('delete', { email_id: emailId });
  }
  detail(emailId: string): Promise<MarketingEmailDetail> {
    return this.post('detail', { email_id: emailId });
  }
  render(selection: MarketingSelection): Promise<{ html: string; snapshot?: boolean; editor_html?: string }> {
    return this.post('render', selection);
  }
  preview(selection: MarketingSelection): Promise<MarketingPreview> {
    return this.post('preview', selection);
  }
  refreshRecipients(previewId: string): Promise<MarketingPreview & { tested: boolean; audience_changed: boolean }> {
    return this.post('preview', { refresh_id: previewId });
  }
  testRecipients(previewId: string, groupId: string): Promise<{ recipients: MarketingPreview['recipients'] }> {
    return this.post('test', { preview_id: previewId, group_id: groupId, list_recipients: true });
  }
  test(previewId: string, contactId: string, groupId = ''): Promise<MarketingStatus> {
    return this.post('test', { preview_id: previewId, contact_id: contactId, ...(groupId ? { group_id: groupId } : {}) });
  }
  submit(
    previewId: string,
    scheduledAt: Date | null,
    organizationTimeZone?: string,
  ): Promise<MarketingStatus> {
    if (scheduledAt && organizationTimeZone) {
      const pad = (value: number) => String(value).padStart(2, '0');
      const local = `${scheduledAt.getFullYear()}-${pad(scheduledAt.getMonth() + 1)}-${pad(scheduledAt.getDate())}T${pad(scheduledAt.getHours())}:${pad(scheduledAt.getMinutes())}`;
      return this.post('submit', { preview_id: previewId, scheduled_local: local });
    }
    return this.post('submit', {
      preview_id: previewId,
      scheduled_at: scheduledAt?.toISOString() ?? '',
    });
  }
  changeSchedule(previewId: string, expectedDue: string, local: string, cancel: boolean): Promise<MarketingStatus & { scheduled_at: string }> {
    return this.post('schedule', { preview_id: previewId, expected_due: expectedDue, scheduled_local: local, cancel });
  }
  status(previewId: string): Promise<MarketingStatus> {
    return this.post('status', { preview_id: previewId });
  }
  deliverability(operation: 'email_health' | 'email_eligibility' | 'email_pause' | 'email_policy_read' | 'email_policy_update' | 'email_suppressions', input: object): Promise<unknown> {
    return this.post(operation, input);
  }

  async importHtml(command: object): Promise<Record<string, unknown>> {
    const result = await this.post<Record<string, unknown>>('html_import', command);
    if (typeof result['zip_html'] !== 'string') return result;
    let html = result['zip_html'];
    const uploads = result['uploads'] as { placeholder: string; name: string; image: string }[];
    const assets: EmailMediaItem[] = [];
    // Reuse the dedicated media route for access checks, deduplication and public delivery verification.
    for (const asset of uploads) {
      const item = await firstValueFrom(this.media.upload(asset.name, 'image/png', asset.image));
      if (!validEmailMedia(item) || !item.url.startsWith('https://')) throw new Error('Unable to verify an imported image.');
      html = html.replaceAll(asset.placeholder, () => item.url);
      assets.push(item);
    }
    if (/email-import\.invalid/i.test(html)) throw new Error('A ZIP image could not be resolved.');
    // Apply the same size, branding and sanitizer checks as a standalone import after URL expansion.
    const preview = await this.post<Record<string, unknown>>('html_import', {
      action: 'preview', input: { source: 'html_paste', html }
    });
    const warnings = [result['warnings'], preview['warnings']].flatMap(value => Array.isArray(value) ? value : []);
    return { ...preview, assets, warnings: [...new Set(warnings)] };
  }
  libraryList(kind: MarketingLibraryKind, cursor = ''): Promise<{ items: Record<string, unknown>[]; next_cursor: string | null }> {
    return this.post('library', { action: 'list', kind, cursor });
  }
  libraryDetail(kind: MarketingLibraryKind, id: string): Promise<{ item: MarketingLibraryItem }> {
    return this.post('library', { action: 'detail', kind, id });
  }
  libraryPreview(kind: MarketingLibraryKind, id: string): Promise<{ html: string }> {
    return this.post('library', { action: 'preview', kind, id });
  }
  librarySave(item: MarketingLibraryItem): Promise<{ id: string; revision: string }> {
    return this.post('library', { action: 'save', kind: item.kind, id: item.id, revision: item.revision, item });
  }
  libraryDelete(item: MarketingLibraryItem): Promise<unknown> {
    return this.post('library', { action: 'delete', kind: item.kind, id: item.id, revision: item.revision });
  }
  designContent(kind: string, cursor = '', search = ''): Promise<{ items: MarketingDesignContentItem[]; next_cursor: string | null }> {
    return this.post('design_content', { kind, cursor, search });
  }

  private post<T>(operation: string, input: object): Promise<T> {
    return firstValueFrom(this.api.post<T, object>(`${this.base}/${operation}`, input));
  }
}

