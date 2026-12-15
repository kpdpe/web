import { HttpClient } from '@angular/common/http';
import { Observable, defer, map, takeUntil, throwError, timeout } from 'rxjs';
import { ApiClientService } from '../../core/api/api-client.service';
import { appEnvironment } from '../../core/config/app-environment';
import { CampaignEditorContext } from '../../core/auth/campaign-editor-context';
import { assertApiSuccess } from '../../core/api/api-response';

/** Only the existing full editor receives this adapter. The session and bearer token stay unchanged. */
export class CampaignSupportApiClient extends ApiClientService {
  private readonly creationMutationId = crypto.randomUUID();
  constructor(private readonly transport: HttpClient, private readonly support: CampaignEditorContext) { super(transport); }
  override get<T>(path: string): Observable<T> { return this.delegate('GET', path, null); }
  override post<T, B extends object | null>(path: string, body: B): Observable<T> {
    // The already-authenticated support gateway has its own allowlisted settings read.
    if (/^\/campaign\/[^/]+\/intakesettings$/.test(path) &&
        body && 'include_disabled_intervals' in body && body.include_disabled_intervals === true)
      return this.delegate('GET', path, null);
    return this.delegate('POST', path, body);
  }
  override put<T, B extends object>(path: string, body: B): Observable<T> { return this.delegate('PUT', path, body); }
  override delete<T>(path: string): Observable<T> { return this.delegate('DELETE', path, null); }
  override requestWithBody<T>(method: string, path: string, body: object): Observable<T> { return this.delegate(method, path, body); }
  private delegate<T>(method: string, path: string, body: object | null): Observable<T> {
    const mutationId = method === 'GET' ? undefined : this.support.creationChannel ? this.creationMutationId : crypto.randomUUID();
    return defer(() => {
      if (!this.support.available) return throwError(() => new Error('The support context has closed.'));
      const context = this.support.value;
      return this.transport.post<T>(`${appEnvironment.apiBaseUrl}/operations/campaigns`, {
        operation: this.support.creationChannel ? 'channel-create-editor' : context.record && ['event', 'raffle', 'auction', 'store', 'class'].includes(context.record.record_type) ? context.record.record_type + '-editor' : 'campaign-editor', mutation_id: mutationId, organization_id: context.organization.organization_id,
        record_id: context.record?.record_id, record_type: this.support.creationChannel ?? context.record?.record_type, reason: this.support.reason,
        method, path: path.startsWith('/') ? path : '/' + path, body: this.support.creationChannel ? channelCreationBody(body, this.support.creationChannel) : body,
      }).pipe(timeout(30000), map(assertApiSuccess), takeUntil(this.support.closed));
    });
  }
}

/** Preserve the entered wall-clock fields; the server applies the verified organization's zone. */
export function channelCreationBody(body: object | null, channel: string): object | null {
  if (!body) return body;
  const copy = structuredClone(body) as Record<string, unknown>;
  const candidate = channel === 'campaign' ? copy['campaign_details'] : copy;
  if (!candidate || typeof candidate !== 'object' || Array.isArray(candidate)) return copy;
  const dates = candidate as Record<string, unknown>;
  const fields = channel === 'campaign' ? ['start_date', 'end_date'] : ['event_datetime', 'event_end_datetime', 'recurring_end_datetime', 'drawing_datetime'];
  for (const field of fields) {
    const value = dates?.[field];
    if (!value || value === '1-1-0001') continue;
    const date = value instanceof Date ? value : new Date(String(value));
    if (!Number.isFinite(date.getTime())) throw new Error('Select a valid channel date and time.');
    const pad = (value: number) => String(value).padStart(2, '0');
    dates[field] = date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate()) + 'T' + pad(date.getHours()) + ':' + pad(date.getMinutes()) + ':00';
  }
  return copy;
}
