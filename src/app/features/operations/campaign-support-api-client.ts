import { HttpClient } from '@angular/common/http';
import { Observable, defer, map, takeUntil, throwError, timeout } from 'rxjs';
import { ApiClientService } from '../../core/api/api-client.service';
import { appEnvironment } from '../../core/config/app-environment';
import { CampaignEditorContext } from '../../core/auth/campaign-editor-context';
import { assertApiSuccess } from '../../core/api/api-response';

/** Only the existing full editor receives this adapter. The session and bearer token stay unchanged. */
export class CampaignSupportApiClient extends ApiClientService {
  constructor(private readonly transport: HttpClient, private readonly support: CampaignEditorContext) { super(transport); }
  override get<T>(path: string): Observable<T> { return this.delegate('GET', path, null); }
  override post<T, B extends object | null>(path: string, body: B): Observable<T> { return this.delegate('POST', path, body); }
  override put<T, B extends object>(path: string, body: B): Observable<T> { return this.delegate('PUT', path, body); }
  override delete<T>(path: string): Observable<T> { return this.delegate('DELETE', path, null); }
  override requestWithBody<T>(method: string, path: string, body: object): Observable<T> { return this.delegate(method, path, body); }
  private delegate<T>(method: string, path: string, body: object | null): Observable<T> {
    const mutationId = method === 'GET' ? undefined : crypto.randomUUID();
    return defer(() => {
      if (!this.support.available) return throwError(() => new Error('The support context has closed.'));
      const context = this.support.value;
      return this.transport.post<T>(`${appEnvironment.apiBaseUrl}/operations/campaigns`, {
        operation: context.record && ['event', 'raffle', 'auction', 'store', 'class'].includes(context.record.record_type) ? context.record.record_type + '-editor' : 'campaign-editor', mutation_id: mutationId, organization_id: context.organization.organization_id,
        record_id: context.record!.record_id, record_type: context.record!.record_type,
        method, path: path.startsWith('/') ? path : '/' + path, body,
      }).pipe(timeout(30000), map(assertApiSuccess), takeUntil(this.support.closed));
    });
  }
}
