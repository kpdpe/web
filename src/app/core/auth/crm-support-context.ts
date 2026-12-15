import { InjectionToken } from '@angular/core';
import { Subject } from 'rxjs';

export interface CrmSupportDetails {
  operator_id: string;
  organization: { organization_id: string; name: string; time_zone: string; currency: string };
  capabilities: { edit: boolean; sensitive: boolean };
}

/** One verified organization per mounted support screen; never replaces the login session. */
export class CrmSupportContext {
  readonly closed = new Subject<void>();
  private active = true;
  constructor(readonly value: CrmSupportDetails) {}
  get available(): boolean { return this.active; }
  get organizationId(): string { return this.active ? this.value.organization.organization_id : ''; }
  path(path: string): string {
    return path.replace(/^\/crm(?=\/|$)/, '/operations/crm/' + this.value.organization.organization_id);
  }
  close(): void {
    this.active = false;
    this.closed.next();
    this.closed.complete();
  }
}

export const CRM_SUPPORT_CONTEXT = new InjectionToken<CrmSupportContext>('Verified CRM support organization');
