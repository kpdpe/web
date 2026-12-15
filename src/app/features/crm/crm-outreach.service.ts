import { Injectable } from "@angular/core";
import { Observable, map } from "rxjs";
import { assertApiSuccess } from "../../core/api/api-response";
import { ApiClientService } from "../../core/api/api-client.service";

@Injectable({ providedIn: "root" })
export class CrmOutreachService {
  constructor(private readonly api: ApiClientService) { }

  getSocialConnections(organizationId: string): Observable<unknown> {
    return this.api.get<unknown>(`organization/${organizationId}/social/connections?organization_id=${encodeURIComponent(organizationId)}`,).pipe(map(assertApiSuccess));
  }

  getSocialConnection(organizationId: string, connectionId: string): Observable<Record<string, unknown>> {
    return this.api.get<Record<string, unknown>>(`organization/${organizationId}/social/connections/${connectionId}?organization_id=${encodeURIComponent(organizationId)}`).pipe(map(assertApiSuccess));
  }

  authorizeSocialConnection(organizationId: string, platform: string, redirectUri: string,): Observable<Record<string, unknown>> {
    return this.api.post<Record<string, unknown>, object>(`organization/${organizationId}/social/connections`, { organization_id: organizationId, platform, redirect_uri: redirectUri, }).pipe(map(assertApiSuccess));
  }

  completeSocialCallback(organizationId: string, platform: string, code: string, redirectUri: string, state = "",): Observable<unknown> {
    return this.api.post<unknown, object>(`organization/${organizationId}/social/connections/callback`, { organization_id: organizationId, platform, code, state, redirect_uri: redirectUri, }).pipe(map(assertApiSuccess));
  }

  disconnectSocialConnection(organizationId: string, connectionId: string,): Observable<unknown> {
    return this.api.delete<unknown>(`organization/${organizationId}/social/connections/${connectionId}?organization_id=${encodeURIComponent(organizationId)}`,).pipe(map(assertApiSuccess));
  }

  getSocialPosts(organizationId: string): Observable<unknown> {
    return this.api.get<unknown>(`organization/${organizationId}/social/posts?organization_id=${encodeURIComponent(organizationId)}`,).pipe(map(assertApiSuccess));
  }

  createSocialPost(organizationId: string, request: object,): Observable<unknown> {
    return this.api.post<unknown, object>(`organization/${organizationId}/social/posts`, { ...request, organization_id: organizationId },).pipe(map(assertApiSuccess));
  }

  updateSocialPost(organizationId: string, postId: string, request: object,): Observable<unknown> {
    return this.api.put<unknown, object>(`organization/${organizationId}/social/posts/${postId}`, { ...request, organization_id: organizationId },).pipe(map(assertApiSuccess));
  }

  publishSocialPost(organizationId: string, postId: string,): Observable<unknown> {
    return this.api.post<unknown, object>(`organization/${organizationId}/social/posts/${postId}/publish`, { organization_id: organizationId },).pipe(map(assertApiSuccess));
  }

  scheduleSocialPost(organizationId: string, postId: string, scheduledDateUtc: string,): Observable<unknown> {
    return this.api.post<unknown, object>(`organization/${organizationId}/social/posts/${postId}/schedule`, { organization_id: organizationId, scheduled_date_utc: scheduledDateUtc, }).pipe(map(assertApiSuccess));
  }

  cancelSocialPost(organizationId: string, postId: string,): Observable<unknown> {
    return this.api.post<unknown, object>(`organization/${organizationId}/social/posts/${postId}/cancel`, { organization_id: organizationId },).pipe(map(assertApiSuccess));
  }

  getSocialPost(organizationId: string, postId: string): Observable<unknown> {
    return this.api.get<unknown>(`organization/${organizationId}/social/posts/${postId}?organization_id=${encodeURIComponent(organizationId)}`,).pipe(map(assertApiSuccess));
  }
  getSocialPostStatus(organizationId: string, postId: string,): Observable<unknown> {
    return this.api.get<unknown>(`organization/${organizationId}/social/posts/${postId}/status?organization_id=${encodeURIComponent(organizationId)}`,).pipe(map(assertApiSuccess));
  }
  getSocialPostAnalytics(organizationId: string, postId: string,): Observable<unknown> {
    return this.api.get<unknown>(`organization/${organizationId}/social/posts/${postId}/analytics?organization_id=${encodeURIComponent(organizationId)}`,).pipe(map(assertApiSuccess));
  }

  getOrganizationProfile(organizationId: string,): Observable<Record<string, unknown>> {
    return this.api.get<Record<string, unknown>>(`organization/${organizationId}/profile`,);
  }

  getTextMessages(organizationId: string): Observable<unknown> {
    return this.api.get<unknown>(`organization/${organizationId}/text-messages`,).pipe(map(assertApiSuccess));
  }

  getTextMessage(organizationId: string, messageId: string,): Observable<unknown> {
    return this.api.get<unknown>(`organization/${organizationId}/text-messages/${messageId}`,).pipe(map(assertApiSuccess));
  }

  getContactTextMessages(organizationId: string, contactId: string,): Observable<unknown> {
    return this.api.get<unknown>(`organization/${organizationId}/crm/contacts/${contactId}/text-messages`,).pipe(map(assertApiSuccess));
  }

  updateTextConsent(organizationId: string, optIn: boolean, request: object,): Observable<unknown> {
    return this.api.post<unknown, object>(`organization/${organizationId}/text-messages/consent/${optIn ? "opt-in" : "opt-out"}`, request,).pipe(map(assertApiSuccess));
  }

  sendTextMessage(organizationId: string, request: object,): Observable<unknown> {
    return this.api.post<unknown, object>(`organization/${organizationId}/text-messages`, { ...request, send_message: request, send_text_message: request, },).pipe(map(assertApiSuccess));
  }

  previewBulkTextMessages(
    organizationId: string,
    request: {
      preview_only?: boolean;
      group_type?: string;
      country_code?: string;
      body: string;
      messages?: readonly object[];
    },
  ): Observable<unknown> {
    const payload = {
      preview_only: true,
      country_code: 'US',
      ...request,
    };
    return this.api.post<unknown, object>(`organization/${organizationId}/text-messages/bulk`, payload).pipe(map(assertApiSuccess));
  }

  sendBulkTextMessages(
    organizationId: string,
    request:
      | readonly object[]
      | {
        preview_only?: boolean;
        group_type?: string;
        country_code?: string;
        body?: string;
        messages?: readonly object[];
      },
  ): Observable<unknown> {
    const payload = Array.isArray(request) ? { country_code: 'US', messages: request } : { country_code: 'US', preview_only: false, ...request };
    return this.api.post<unknown, object>(`organization/${organizationId}/text-messages/bulk`, payload).pipe(map(assertApiSuccess));
  }

  scheduleTextMessage(organizationId: string, request: object,): Observable<unknown> {
    return this.api.post<unknown, object>(`organization/${organizationId}/text-messages/scheduled`, request,).pipe(map(assertApiSuccess));
  }

  cancelTextMessage(organizationId: string, messageId: string,): Observable<unknown> {
    return this.api.requestWithBody<unknown>("DELETE", `organization/${organizationId}/text-messages/${messageId}`, {},).pipe(map(assertApiSuccess));
  }
}
