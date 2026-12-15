import { environment } from '../../../environments/environment';
import { SmsInsightsQuery, SmsInsightsResponse, readSmsInsights, smsInsightsQuery } from './sms-insights.model';
import { SmsSendAttempts, requireCompletedSms } from './sms-send-attempts';
export interface SmsTrackingFields {
  resource_id?: string;
  resource_type?: string;
  text_message_campaign_id?: string;
  destination_url?: string;
  scheduled_at_utc?: string;
}
import { Injectable } from "@angular/core";
import { Observable, defer, firstValueFrom, map } from "rxjs";
import { assertApiSuccess, isApiRejection } from "../../core/api/api-response";
import { ApiClientService } from "../../core/api/api-client.service";

@Injectable({ providedIn: "root" })
export class CrmOutreachService {
  private readonly smsAttempts = new SmsSendAttempts({
    getItem: key => localStorage.getItem(key),
    setItem: (key, value) => localStorage.setItem(key, value),
    removeItem: key => localStorage.removeItem(key),
  });
  constructor(private readonly api: ApiClientService) { }

  getSmsInsights(query: SmsInsightsQuery): Observable<SmsInsightsResponse> {
    // Identity comes from authenticated claims, never a query-string account ID.
    return defer(() => this.api.get<unknown>('sms/analytics?' + smsInsightsQuery(query)))
      .pipe(map(readSmsInsights));
  }

  previewTextMessage(organizationId: string, request: object): Observable<unknown> {
    // No destination phone/contact is included: a gateway that drops preview_only
    // must fail validation rather than accidentally dispatch a preview.
    return this.api.post<unknown, object>(      'organization/' + organizationId + '/text-messages', {
        body: (request as Record<string, unknown>)['body'],
        resource_id: (request as Record<string, unknown>)['resource_id'],
        resource_type: (request as Record<string, unknown>)['resource_type'],
        text_message_campaign_id: (request as Record<string, unknown>)['text_message_campaign_id'],
        destination_url: (request as Record<string, unknown>)['destination_url'],
        preview_only: true,
      })
      .pipe(map(assertApiSuccess));
  }

  private submitSms(organizationId: string, operation: string, request: object,
    submit: (payload: object) => Observable<unknown>): Observable<unknown> {
    return defer(async () => {
      const attempt = await this.smsAttempts.reserve(environment.apiBaseUrl + ':' + organizationId + ':' + operation, request);
      try {
        const response = await firstValueFrom(submit({ ...request, idempotency_key: attempt.key }));
        requireCompletedSms(assertApiSuccess(response));
        this.smsAttempts.complete(attempt.storageKey, attempt.key);
        return response;
      } catch (error) {
        if (isApiRejection(error)) this.smsAttempts.complete(attempt.storageKey, attempt.key);
        throw error;
      }
    });
  }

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
    return this.submitSms(organizationId, "send", request, payload => this.api.post<unknown, object>(`organization/${organizationId}/text-messages`, { ...payload, send_message: payload, send_text_message: payload }));
  }

  previewBulkTextMessages(
    organizationId: string,
    request: SmsTrackingFields & {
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
      | (SmsTrackingFields & {
        preview_only?: boolean;
        group_type?: string;
        country_code?: string;
        body?: string;
        messages?: readonly object[];
      }),
  ): Observable<unknown> {
    const payload = Array.isArray(request) ? { country_code: 'US', messages: request } : { country_code: 'US', preview_only: false, ...request };
    return this.submitSms(organizationId, "bulk", payload, body => this.api.post<unknown, object>(`organization/${organizationId}/text-messages/bulk`, body));
  }

  scheduleTextMessage(organizationId: string, request: object,): Observable<unknown> {
    return this.submitSms(organizationId, "schedule", request, payload => this.api.post<unknown, object>(`organization/${organizationId}/text-messages/scheduled`, payload));
  }

  cancelTextMessage(organizationId: string, messageId: string,): Observable<unknown> {
    return this.api.requestWithBody<unknown>("DELETE",`organization/${organizationId}/text-messages/${messageId}`,{ message_id: messageId },).pipe(map(assertApiSuccess));
  }
}
