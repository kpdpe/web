import { HttpClient } from '@angular/common/http';
import { Observable, defer, map, takeUntil, throwError, timeout } from 'rxjs';
import { ApiClientService } from '../../core/api/api-client.service';
import { assertApiSuccess } from '../../core/api/api-response';
import { appEnvironment } from '../../core/config/app-environment';
import { CrmSupportContext } from '../../core/auth/crm-support-context';

export class CrmSupportApiClient extends ApiClientService {
  constructor(private readonly transport: HttpClient, private readonly support: CrmSupportContext) { super(transport); }
  override get<T>(path: string): Observable<T> { return this.delegate('GET', path, null); }
  override post<T, B extends object | null>(path: string, body: B): Observable<T> { return this.delegate('POST', path, body); }
  override put<T, B extends object>(path: string, body: B): Observable<T> { return this.delegate('PUT', path, body); }
  override delete<T>(path: string): Observable<T> { return this.delegate('DELETE', path, null); }
  override requestWithBody<T>(method: string, path: string, body: object): Observable<T> { return this.delegate(method, path, body); }

  private delegate<T>(method: string, path: string, body: object | null): Observable<T> {
    const mutationId = crypto.randomUUID();
    return defer(() => {
      if (!this.support.available) return throwError(() => new Error('This CRM support workspace has closed.'));
      return this.transport.post<T>(`${appEnvironment.apiBaseUrl}/operations/campaigns`, {
        operation: 'crm-editor', organization_id: this.support.organizationId,
        mutation_id: mutationId, method, path: '/' + path.replace(/^\//, ''), body,
      }).pipe(timeout(30000), map(assertApiSuccess), takeUntil(this.support.closed));
    });
  }
}
