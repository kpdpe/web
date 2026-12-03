import { InjectionToken } from '@angular/core';
import { Subject } from 'rxjs';

export interface CrmSupportDetails {
  operator_id: string;
  organization: { organization_id: string; name: string; time_zone: string; currency: string };
  capabilities: { edit: boolean; sensitive: boolean; send_email?: boolean; create_templates?: boolean; shared_templates?: boolean };
}

/** One verified organization per mounted support screen; never replaces the login session. */
export class CrmSupportContext {
  readonly closed = new Subject<void>();
  private active = true;
  constructor(readonly value: CrmSupportDetails) {}
  get canSendEmail(): boolean {
    return this.active && !this.sharedTemplates && this.value.capabilities.edit &&
      (this.value.capabilities.send_email ?? this.value.capabilities.sensitive);
  }
  get canCreateTemplates(): boolean { return this.active && this.value.capabilities.create_templates === true; }
  get sharedTemplates(): boolean { return this.active && this.value.capabilities.shared_templates === true; }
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
