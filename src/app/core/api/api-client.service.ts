import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { identityValue } from '../auth/auth-session.service';
import { appEnvironment } from '../config/app-environment';

@Injectable({ providedIn: 'root' })
export class ApiClientService {
  constructor(private readonly http: HttpClient) {}

  post<TResponse, TBody extends object | null>(path: string, body: TBody): Observable<TResponse> {
    return this.http.post<TResponse>(this.url(path), body);
  }

  get<TResponse>(path: string): Observable<TResponse> {
    return this.http.get<TResponse>(this.url(path));
  }

  put<TResponse, TBody extends object>(path: string, body: TBody): Observable<TResponse> {
    return this.http.put<TResponse>(this.url(path), body);
  }

  delete<TResponse>(path: string): Observable<TResponse> {
    return this.http.delete<TResponse>(this.url(path));
  }

  requestWithBody<TResponse>(method: string, path: string, body: object): Observable<TResponse> {
    return this.http.request<TResponse>(method, this.url(path), { body });
  }

  private url(path: string): string {
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    // Reject malformed tenant paths at the shared boundary; public organization reads
    // still accept their explicit IDs. This does not replace backend authorization.
    const tenant =
      normalizedPath.match(/^\/organization\/([^/?]*)(?:\/|$)/)?.[1] ??
      normalizedPath.match(/^\/([^/?]*)\/campaigns(?:[/?]|$)/)?.[1];
    if (tenant !== undefined && !identityValue(decodeURIComponent(tenant))) {
      throw new Error('No organization context is available.');
    }
    return `${appEnvironment.apiBaseUrl}${normalizedPath}`;
  }
}
