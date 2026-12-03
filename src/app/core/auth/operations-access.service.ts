import { computed, inject, Injectable, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { ApiClientService } from '../api/api-client.service';
import { AuthSessionService } from './auth-session.service';

export interface OperationsAccess {
  allowed: boolean;
  can_delegate: boolean;
  is_platform_operator: boolean;
  organization_id: string;
}
const denied: OperationsAccess = { allowed: false, can_delegate: false, is_platform_operator: false, organization_id: '' };

@Injectable({ providedIn: 'root' })
export class OperationsAccessService {
  private readonly api = inject(ApiClientService);
  private readonly sessions = inject(AuthSessionService);
  private readonly result = signal<{ token: string; access: OperationsAccess } | null>(null);
  private pending: { token: string; request: Promise<OperationsAccess> } | null = null;
  readonly access = computed(() => {
    const result = this.result();
    return this.sessions.isAuthenticated() && result && result.token === this.sessions.session()?.token ? result.access : denied;
  });
  readonly error = signal('');
  readonly allowed = computed(() => this.access().allowed);
  readonly canDelegate = computed(() => this.access().can_delegate);

  async refresh(): Promise<OperationsAccess> {
    this.error.set('');
    const token = this.sessions.token;
    if (!token) { this.result.set(null); return denied; }
    if (this.pending?.token === token) return this.pending.request;
    const request = firstValueFrom(this.api.get<OperationsAccess>(`/operations/access?check=${Date.now()}`))
      .then(access => {
        // A completed request must not authorize navigation for a different session.
        if (this.sessions.token !== token) return denied;
        this.result.set({ token, access });
        return access;
      })
      .catch(() => { if (this.sessions.token === token) { this.result.set({ token, access: denied }); this.error.set('Unable to verify Operations Management access. Please reload to try again.'); } return denied; })
      .finally(() => { if (this.pending?.token === token) this.pending = null; });
    this.pending = { token, request };
    return request;
  }
}
