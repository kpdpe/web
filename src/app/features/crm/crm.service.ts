import { recordFromApi as objectFromApi } from '../../core/api/api-response';
export { recordFromApi as objectFromApi } from '../../core/api/api-response';
export { arrayFromApi } from '../../core/api/api-response';
import { Injectable } from '@angular/core';
import { EMPTY, Observable, expand, map, reduce, retry, timeout } from 'rxjs';
import { assertApiSuccess } from '../../core/api/api-response';
import { ApiClientService } from '../../core/api/api-client.service';
import { ContactPageQuery, contactPage } from './crm-contact-paging';
import { ContactActivitySummary, contactActivitySummary } from './crm-contact-activity';

export interface CrmContact {
  readonly contact_id?: string;
  readonly donor_contact_id?: string;
  readonly id?: string;
  readonly first_name?: string;
  readonly last_name?: string;
  readonly name?: string;
  readonly email?: string;
  readonly phone?: string;
  readonly contact_type?: string;
  readonly city?: string;
  readonly state?: string;
  readonly emailoptin?: boolean;
  readonly phoneoptin?: boolean;
  readonly mailoptin?: boolean;
}

export interface CrmGroup {
  readonly contact_group_id?: string;
  readonly id?: string;
  readonly name?: string;
  readonly description?: string;
  readonly group_type?: string;
  readonly contact_count?: number;
}

export interface CrmEmail {
  readonly status_state?: string;
  readonly lifecycle_actions?: readonly string[];
  email_type?: string;
  readonly notification_id?: string;
  readonly email_id?: string;
  readonly id?: string;
  readonly notify_date?: string;
  readonly sent_timestamp?: string;
  readonly contact_group_names?: string;
  readonly group_names?: readonly string[];
  readonly subject?: string;
  readonly recipient_count?: number;
  readonly sent_emails?: number;
  readonly status?: string;
}

export interface CrmFromEmail {
  readonly email_address_id?: string;
  readonly email_address?: string;
  readonly first_name?: string;
  readonly last_name?: string;
  readonly title?: string;
  readonly status_state?: string;
  readonly address_id?: string;
  readonly id?: string;
  readonly from_email_address?: string;
  readonly email?: string;
  readonly from_name?: string;
  readonly verified?: boolean;
  readonly status?: string;
}

export interface CrmTemplate {
  readonly email_template_id?: string;
  readonly emailtemplateid?: string;
  readonly id?: string;
  readonly name?: string;
  readonly subject?: string;
  readonly template_type?: string;
  readonly type?: string;
  readonly description?: string;
}

@Injectable({ providedIn: 'root' })
export class CrmService {
  constructor(private readonly api: ApiClientService) {}

  getImportMessages(organizationId: string): Observable<unknown> {
    return this.api.get<unknown>(`/${organizationId}/messages`);
  }

  getContacts(organizationId: string): Observable<unknown> {
    return this.api.get<unknown>(`organization/${organizationId}/crm/contacts`);
  }

  getContactActivitySummary(organizationId: string, timeZone: string): Observable<ContactActivitySummary> {
    const params = new URLSearchParams({ paged: 'true', activity_summary: 'true', activity_format: 'summary', time_zone: timeZone });
    return this.api.get(`organization/${encodeURIComponent(organizationId)}/crm/contacts?${params}`)
      .pipe(timeout(15_000), retry({ count: 1, delay: 1000 }), map(contactActivitySummary));
  }

  getContactActivity(organizationId: string): Observable<readonly Record<string, unknown>[]> {
    // This endpoint projects only dates and names, without loading full CRM profiles.
    // Follow every cursor: the first batch alone is not an organization total.
    const read = (cursor = '') => {
      const params = new URLSearchParams({ paged: 'true', activity_summary: 'true', cursor });
      return this.api.get(`organization/${encodeURIComponent(organizationId)}/crm/contacts?${params}`)
        .pipe(timeout(15_000), retry({ count: 2, delay: 1000 }), map(contactPage));
    };
    return read().pipe(
      expand(page => page.next_cursor ? read(page.next_cursor) : EMPTY, 1),
      reduce((rows, page) => {
        if (!page.page_complete) throw new Error('Contact activity returned an incomplete batch.');
        for (const row of page.items) {
          const id = row['contact_id'];
          if (typeof id !== 'string' || !id) throw new Error('Contact activity is missing its identifier.');
          rows.set(id, row);
        }
        return rows;
      }, new Map<string, Record<string, unknown>>()),
      map(rows => [...rows.values()]),
    );
  }

  getContactPage(organizationId: string, query: ContactPageQuery): Observable<unknown> {
    const params = new URLSearchParams({ paged: 'true', page_size: String(query.page_size),
      cursor: query.cursor || '', search: query.search || '', group_ids: (query.group_ids || []).join(','),
      sort: query.sort || '', direction: query.direction || 'ascending' });
    return this.api.get(`organization/${encodeURIComponent(organizationId)}/crm/contacts?${params}`);
  }

  getContact(organizationId: string, contactId: string): Observable<unknown> {
    return this.api.get<unknown>(`organization/${organizationId}/crm/contacts/${contactId}`);
  }

  saveContact(organizationId: string, request: object): Observable<unknown> {
    return this.api.post<unknown, object>(`organization/${organizationId}/crm/contacts`, request).pipe(map(assertApiSuccess));
  }

  updateContact(organizationId: string, contactId: string, request: object): Observable<unknown> {
    return this.api.put<unknown, object>(
      `organization/${organizationId}/crm/contacts/${contactId}`,
      request,
    ).pipe(map(assertApiSuccess));
  }

  deleteContact(organizationId: string, contactId: string): Observable<unknown> {
    return this.api.delete<unknown>(`organization/${organizationId}/crm/contacts/${contactId}`);
  }

  deleteContacts(organizationId: string, contactIds: string[]): Observable<unknown> {
    return this.api.requestWithBody('DELETE', `organization/${organizationId}/crm/contacts`, {
      contact_ids: contactIds,
    });
  }

  getRecipientSummary(
    organizationId: string,
    groupType: string,
    groupIds: string[],
  ): Observable<unknown> {
    return this.api.post(`organization/${organizationId}/crm/contacts/groups`, {
      summary_only: true,
      channel: 'email',
      group_type: groupType,
      group_ids: groupIds,
    });
  }

  getContactsFromGroups(organizationId: string, groupIds: string[]): Observable<unknown> {
    return this.api.post(`organization/${organizationId}/crm/contacts/groups`, {
      group_ids: groupIds,
    });
  }

  importContacts(organizationId: string, request: object): Observable<unknown> {
    return this.api.post<unknown, object>(
      `organization/${organizationId}/crm/contacts/import`,
      request,
    );
  }

  updateContactOptIn(
    organizationId: string,
    contactId: string,
    request: object,
  ): Observable<unknown> {
    return this.api.put<unknown, object>(
      `organization/${organizationId}/crm/contacts/${contactId}/OptIn`,
      request,
    );
  }

  getGroups(organizationId: string): Observable<unknown> {
    return this.api.get<unknown>(`organization/${organizationId}/crm/contactgroups`);
  }

  getGroupsByType(organizationId: string, type: string): Observable<unknown> {
    return this.api.get<unknown>(`organization/${organizationId}/crm/contactgroups/types/${type}`);
  }

  getGroup(organizationId: string, groupId: string): Observable<unknown> {
    return this.api.get<unknown>(`organization/${organizationId}/crm/contactgroups/${groupId}`);
  }

  saveGroup(organizationId: string, request: object): Observable<unknown> {
    return this.api.post<unknown, object>(
      `organization/${organizationId}/crm/contactgroups`,
      request,
    );
  }

  updateGroup(organizationId: string, groupId: string, request: object): Observable<unknown> {
    return this.api.put<unknown, object>(
      `organization/${organizationId}/crm/contactgroups/${groupId}`,
      request,
    );
  }

  deleteGroup(organizationId: string, groupId: string): Observable<unknown> {
    return this.api.delete<unknown>(`organization/${organizationId}/crm/contactgroups/${groupId}`);
  }

  getContactGroups(organizationId: string, contactId: string): Observable<unknown> {
    return this.api.get<unknown>(`organization/${organizationId}/crm/contacts/${contactId}/groups`);
  }

  saveContactGroups(
    organizationId: string,
    contactId: string,
    request: object,
  ): Observable<unknown> {
    return this.api.post<unknown, object>(
      `organization/${organizationId}/crm/contacts/${contactId}/groups`,
      request,
    );
  }

  deleteContactGroups(
    organizationId: string,
    contactId: string,
    request: object,
  ): Observable<unknown> {
    return this.api.requestWithBody<unknown>(
      'DELETE',
      `organization/${organizationId}/crm/contacts/${contactId}/groups`,
      request,
    );
  }
  updatePublicEmailPreference(
    organizationId: string,
    contactId: string,
    email: string,
    optIn: boolean,
  ): Observable<unknown> {
    return this.api.post<unknown, object>(
      `organization/${organizationId}/crm/contacts/${contactId}/OptIn`,
      { organization_id: organizationId, contact_id: contactId, email, opt_in: optIn },
    );
  }
  getGroupContacts(organizationId: string, groupId: string): Observable<unknown> {
    return this.api.get<unknown>(
      `organization/${organizationId}/crm/contactgroups/${groupId}/contacts`,
    );
  }

  saveGroupContacts(organizationId: string, groupId: string, request: object): Observable<unknown> {
    return this.api.post<unknown, object>(
      `organization/${organizationId}/crm/contactgroups/${groupId}/contacts`,
      request,
    );
  }

  deleteGroupContacts(
    organizationId: string,
    groupId: string,
    request: object,
  ): Observable<unknown> {
    return this.api.requestWithBody<unknown>(
      'DELETE',
      `organization/${organizationId}/crm/contactgroups/${groupId}/contacts`,
      request,
    );
  }

  getNotes(organizationId: string, contactId: string): Observable<unknown> {
    return this.api.get<unknown>(`organization/${organizationId}/crm/contacts/${contactId}/notes`);
  }

  getNote(organizationId: string, contactId: string, noteId: string): Observable<unknown> {
    return this.api.get<unknown>(
      `organization/${organizationId}/crm/contacts/${contactId}/notes/${noteId}`,
    );
  }

  saveNote(organizationId: string, contactId: string, request: object): Observable<unknown> {
    return this.api.post<unknown, object>(
      `organization/${organizationId}/crm/contacts/${contactId}/notes`,
      request,
    );
  }

  updateNote(
    organizationId: string,
    contactId: string,
    noteId: string,
    request: object,
  ): Observable<unknown> {
    return this.api.put<unknown, object>(
      `organization/${organizationId}/crm/contacts/${contactId}/notes/${noteId}`,
      request,
    );
  }

  deleteNote(organizationId: string, contactId: string, noteId: string): Observable<unknown> {
    return this.api.delete<unknown>(
      `organization/${organizationId}/crm/contacts/${contactId}/notes/${noteId}`,
    );
  }

  getPledges(organizationId: string, contactId: string): Observable<unknown> {
    return this.api.get<unknown>(
      `organization/${organizationId}/crm/contacts/${contactId}/pledges`,
    );
  }

  getPledge(organizationId: string, contactId: string, pledgeId: string): Observable<unknown> {
    return this.api.get<unknown>(
      `organization/${organizationId}/crm/contacts/${contactId}/pledges/${pledgeId}`,
    );
  }

  savePledge(organizationId: string, contactId: string, request: object): Observable<unknown> {
    return this.api.post<unknown, object>(
      `organization/${organizationId}/crm/contacts/${contactId}/pledges`,
      request,
    );
  }

  updatePledge(
    organizationId: string,
    contactId: string,
    pledgeId: string,
    request: object,
  ): Observable<unknown> {
    return this.api.put<unknown, object>(
      `organization/${organizationId}/crm/contacts/${contactId}/pledges/${pledgeId}`,
      request,
    );
  }

  deletePledge(organizationId: string, contactId: string, pledgeId: string): Observable<unknown> {
    return this.api.delete<unknown>(
      `organization/${organizationId}/crm/contacts/${contactId}/pledges/${pledgeId}`,
    );
  }

  getPledgePayments(
    organizationId: string,
    contactId: string,
    pledgeId: string,
  ): Observable<unknown> {
    return this.api.get<unknown>(
      `organization/${organizationId}/crm/contacts/${contactId}/pledges/${pledgeId}/payments`,
    );
  }

  savePledgePayment(
    organizationId: string,
    contactId: string,
    pledgeId: string,
    request: object,
  ): Observable<unknown> {
    return this.api.post<unknown, object>(
      `organization/${organizationId}/crm/contacts/${contactId}/pledges/${pledgeId}/payments`,
      request,
    );
  }

  getDocuments(organizationId: string, contactId: string): Observable<unknown> {
    return this.api.get<unknown>(
      `organization/${organizationId}/crm/contacts/${contactId}/documents`,
    );
  }

  getDocument(organizationId: string, contactId: string, documentId: string): Observable<unknown> {
    return this.api.get<unknown>(
      `organization/${organizationId}/crm/contacts/${contactId}/documents/${documentId}`,
    );
  }

  saveDocument(organizationId: string, contactId: string, request: object): Observable<unknown> {
    return this.api.post<unknown, object>(
      `organization/${organizationId}/crm/contacts/${contactId}/documents`,
      request,
    );
  }

  updateDocument(
    organizationId: string,
    contactId: string,
    documentId: string,
    request: object,
  ): Observable<unknown> {
    return this.api.put<unknown, object>(
      `organization/${organizationId}/crm/contacts/${contactId}/documents/${documentId}`,
      request,
    );
  }

  deleteDocument(
    organizationId: string,
    contactId: string,
    documentId: string,
  ): Observable<unknown> {
    return this.api.delete<unknown>(
      `organization/${organizationId}/crm/contacts/${contactId}/documents/${documentId}`,
    );
  }

  getEmailSchedules(organizationId: string): Observable<unknown> {
    return this.api.get<unknown>(`organization/${organizationId}/crm/emails/schedules`);
  }

  getEmailSchedule(organizationId: string, scheduleId: string): Observable<unknown> {
    return this.api.get<unknown>(
      `organization/${organizationId}/crm/emails/schedules/${scheduleId}`,
    );
  }

  saveEmailSchedule(organizationId: string, request: object): Observable<unknown> {
    return this.api.post<unknown, object>(
      `organization/${organizationId}/crm/emails/schedules`,
      request,
    );
  }

  updateEmailSchedule(
    organizationId: string,
    scheduleId: string,
    request: object,
  ): Observable<unknown> {
    return this.api.put<unknown, object>(
      `organization/${organizationId}/crm/emails/schedules/${scheduleId}`,
      request,
    );
  }

  deleteEmailSchedule(organizationId: string, scheduleId: string): Observable<unknown> {
    return this.api.delete<unknown>(
      `organization/${organizationId}/crm/emails/schedules/${scheduleId}`,
    );
  }

  getEmailHealth(organizationId: string, month: string): Observable<unknown> {
    return this.api.get<unknown>(`organization/${encodeURIComponent(organizationId)}/crm/emails/sent/health/${encodeURIComponent(month)}`);
  }

  getEmailIssues(organizationId: string, month: string, eventType: string, cursor: string): Observable<unknown> {
    const query = new URLSearchParams({ event_type: eventType, cursor });
    return this.api.get<unknown>(`organization/${encodeURIComponent(organizationId)}/crm/emails/sent/issues/${encodeURIComponent(month)}?${query}`);
  }

  getSentEmails(organizationId: string): Observable<unknown> {
    return this.api.get<unknown>(`organization/${organizationId}/crm/emails/sent`);
  }

  sendEmail(organizationId: string, request: object): Observable<unknown> {
    return this.api.post<unknown, object>(
      `organization/${organizationId}/crm/emails/send`,
      request,
    ).pipe(map(assertApiSuccess));
  }

  triggerEmail(organizationId: string, request: object): Observable<unknown> {
    return this.api.post<unknown, object>(
      `organization/${organizationId}/crm/emails/trigger`,
      request,
    );
  }

  getSmsSenders(organizationId: string): Observable<unknown> {
    return this.api.get<unknown>(`organization/${organizationId}/crm/sms/senders`).pipe(map(assertApiSuccess));
  }

  addSmsSender(organizationId: string, signature: string): Observable<unknown> {
    return this.api.post<unknown, object>(`organization/${organizationId}/crm/sms/senders`, { signature }).pipe(map(assertApiSuccess));
  }

  deleteSmsSender(organizationId: string, signature: string): Observable<unknown> {
    return this.api.requestWithBody<unknown>('DELETE', `organization/${organizationId}/crm/sms/senders`, { signature }).pipe(map(assertApiSuccess));
  }

  getSmsTriggers(organizationId: string): Observable<unknown> {
    return this.api.get<unknown>(`organization/${organizationId}/crm/sms/trigger`).pipe(map(assertApiSuccess));
  }

  updateSmsTriggers(organizationId: string, request: object): Observable<unknown> {
    return this.api.put<unknown, object>(`organization/${organizationId}/crm/sms/trigger`, request).pipe(map(assertApiSuccess));
  }

  getEmailTriggers(organizationId: string): Observable<unknown> {
    return this.api.get<unknown>(`organization/${organizationId}/crm/emails/trigger`);
  }

  updateEmailTriggers(organizationId: string, request: object): Observable<unknown> {
    return this.api.put<unknown, object>(
      `organization/${organizationId}/crm/emails/trigger`,
      request,
    );
  }

  getFromEmails(organizationId: string): Observable<unknown> {
    return this.api.get<unknown>(`organization/${organizationId}/crm/emails`);
  }

  getFromEmail(organizationId: string, addressId: string): Observable<unknown> {
    return this.api.get<unknown>(`organization/${organizationId}/crm/emails/${addressId}`);
  }

  saveFromEmail(organizationId: string, request: object): Observable<unknown> {
    return this.verifyEmailIdentity(organizationId, request);
  }

  updateFromEmail(organizationId: string, addressId: string, request: object): Observable<unknown> {
    return this.api.put<unknown, object>(
      `organization/${organizationId}/crm/emails/${addressId}`,
      request,
    );
  }

  deleteFromEmail(organizationId: string, addressId: string): Observable<unknown> {
    return this.api.delete<unknown>(`organization/${organizationId}/crm/emails/${addressId}`);
  }

  verifyEmailIdentity(organizationId: string, request: object): Observable<unknown> {
    return this.api.post<unknown, object>(
      `organization/${organizationId}/crm/emails/verify/identity`,
      request,
    );
  }

  verifyEmailStatus(organizationId: string): Observable<unknown> {
    return this.api.get<unknown>(`organization/${organizationId}/crm/emails/verify/status`);
  }

  getEmailTemplates(organizationId: string, metadataOnly = false): Observable<unknown> {
    return this.api.get<unknown>(`organization/${organizationId}/crm/emails/templates${metadataOnly ? "?metadata_only=true" : ""}`);
  }

  getEmailTemplate(organizationId: string, templateId: string): Observable<unknown> {
    return this.api.get<unknown>(
      `organization/${organizationId}/crm/emails/templates/${templateId}`,
    ).pipe(map(assertApiSuccess));
  }

  saveEmailTemplate(organizationId: string, request: object): Observable<unknown> {
    return this.api.post<unknown, object>(`organization/${organizationId}/crm/emails/templates`, {
      email_template: request,
    }).pipe(map(assertApiSuccess));
  }

  updateEmailTemplate(
    organizationId: string,
    templateId: string,
    request: object,
  ): Observable<unknown> {
    return this.api.put<unknown, object>(
      `organization/${organizationId}/crm/emails/templates/${templateId}`,
      { email_template: request },
    );
  }

  deleteEmailTemplate(organizationId: string, templateId: string): Observable<unknown> {
    return this.api.delete<unknown>(
      `organization/${organizationId}/crm/emails/templates/${templateId}`,
    );
  }

  previewEmailTemplateHtml(organizationId: string, request: object): Observable<unknown> {
    return this.api.post<unknown, object>(
      `organization/${organizationId}/crm/emails/templates/html`,
      request,
    );
  }

  getEmailTemplateActions(organizationId: string): Observable<unknown> {
    return this.api.get<unknown>(`organization/${organizationId}/crm/emails/templates/actions`);
  }

  getSegmentationThresholds(organizationId: string): Observable<unknown> {
    return this.api.get<unknown>(`organization/${organizationId}/crm/segmentation/thresholds`);
  }

  saveSegmentationThresholds(organizationId: string, request: object): Observable<unknown> {
    return this.api.post<unknown, object>(
      `organization/${organizationId}/crm/segmentation/thresholds`,
      request,
    );
  }

  getTokenGlossary(organizationId: string): Observable<unknown> {
    return this.api.get<unknown>(`organization/${organizationId}/crm/token-glossary`);
  }

  getEmailTrackingStatus(emailId: string): Observable<unknown> {
    return this.api.get<unknown>(`organization/tracking/email/${emailId}/status`);
  }
}

export function crmId(record: Record<string, unknown>, ...keys: string[]): string {
  for (const key of keys) {
    const value = record[key];
    if (value !== undefined && value !== null && `${value}`.trim()) return `${value}`;
  }
  return '';
}
