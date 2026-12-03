import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { ApiClientService } from '../../core/api/api-client.service';

export interface MarketingOption {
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

@Injectable({ providedIn: 'root' })
export class MarketingEmailsService {
  private readonly api = inject(ApiClientService);
  private readonly base = '/operations/marketing';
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
  render(selection: MarketingSelection): Promise<{ html: string; editor_html?: string }> {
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
  status(previewId: string): Promise<MarketingStatus> {
    return this.post('status', { preview_id: previewId });
  }
  deliverability(operation: 'email_health' | 'email_eligibility' | 'email_pause' | 'email_policy_read' | 'email_policy_update' | 'email_suppressions', input: object): Promise<unknown> {
    return this.post(operation, input);
  }

  private post<T>(operation: string, input: object): Promise<T> {
    return firstValueFrom(this.api.post<T, object>(`${this.base}/${operation}`, input));
  }
}

