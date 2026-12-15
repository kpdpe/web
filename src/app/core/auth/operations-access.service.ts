import { DestroyRef } from '@angular/core';
import { Router } from '@angular/router';
import { routeAllowed } from './operations-modules';
import { administrator, permits, ModuleId } from './operations-modules';
import { computed, inject, Injectable, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { ApiClientService } from '../api/api-client.service';
import { AuthSessionService } from './auth-session.service';

export interface OperationsAccess {
  allowed_operations_modules?: readonly string[];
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
  readonly administrator = computed(() => administrator(this.access()));
  hasModuleAccess(...ids: ModuleId[]): boolean { return permits(this.access(), ...ids); }
  readonly canDelegate = computed(() => this.access().can_delegate);

  private readonly router = inject(Router);
  constructor() {
    const focus = () => {
      if (this.sessions.isAuthenticated() && /^\/(operations|growth|dashboard|marketing)(\/|\?|$)/.test(this.router.url))
        void this.revalidate();
    };
    if (typeof window === 'undefined') return;
    window.addEventListener('focus', focus);
    inject(DestroyRef).onDestroy(() => window.removeEventListener('focus', focus));
  }

  async revalidate(): Promise<void> {
    const token = this.sessions.token;
    const previous = this.access();
    await this.refresh();
    if (token !== this.sessions.token) return;
    let current = this.router.routerState.snapshot.root;
    while (current.firstChild) current = current.firstChild;
    const modules = current.data['operationsModules'] as ModuleId[] | undefined;
    if (!modules) return;
    const revoked = modules.some(id => permits(previous, id) && !this.hasModuleAccess(id));
    if (revoked || !routeAllowed(this.access(), modules)) {
      await this.router.navigate(['/dashboard'], {replaceUrl:true, queryParams:{operationsDenied:1}});
    }
  }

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
